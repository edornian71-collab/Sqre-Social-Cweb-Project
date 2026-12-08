const express = require('express');
const db = require("./database");
const router = express.Router();
const { requiredAuthenticateToken } = require('../jwt.js');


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
        bio: user.bio,
        posts: plainPosts
    });
});

module.exports = router;

