const express = require('express');
const db = require("./database");
const router = express.Router();
const { requiredAuthenticateToken } = require('../jwt.js');
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: 'public/uploads/',
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 10_000_000 } // 10 MB
});

router.get('/profile', requiredAuthenticateToken, async (req, res) => {
    const userId = req.user.id;

    const user = await db.getUser(userId);
    const posts = await db.getPostsByAuthor(userId);

// Convert the user's posts to plain objects and add each one's comment count.
    const plainPosts = await Promise.all(posts.map(async post => ({
        ...post.dataValues,
        commentCount: await db.countCommentsByPost(post.postId)
    })));

    res.render('Profile', {
        title: 'Profile',
        displayName: user.displayName,
        profilePicture: user.profilePicture,
        bio: user.bio,
        posts: plainPosts
    });
});

router.post('/api/upload', requiredAuthenticateToken, upload.single('profilePicture'), async (req, res) => {
    const userId = req.user.id;
    const link = `/uploads/${req.file.filename}`;

    if (!req.file) {
        return res.status(400).json({error: 'Picture is required.'})
    }

    const result = await db.updateUserProfilePicture(userId, link);

    if (!result) {
        return res.status(500).json({error: 'Unable to find your user.'})
    }

    res.json({message: 'Picture uploaded and saved.'}).redirect('/profile');
})

router.post('/api/bio', requiredAuthenticateToken, async (req, res) => {
    // Trim the text and cut it to 150 characters, which is the column's limit
    const bio = (req.body.bio || '').trim().slice(0, 150);

    await db.updateUserBio(req.user.id, bio);

    res.redirect('/profile');
});

module.exports = router;

