const express = require('express');
const db = require("./database");
const router = express.Router();
const { requiredAuthenticateToken } = require('../jwt.js');


router.get('/profile', requiredAuthenticateToken, async (req, res) => {
    const userId = req.user.id;

    const user = await db.getUser(userId);
    const posts = await db.getPostsByAuthor(userId);

    // Convert Sequelize objects into plain JavaScript objects
    const plainPosts = posts.map(post => post.dataValues);

    res.render('Profile', {
        title: 'Profile',
        displayName: user.displayName,
        bio: user.bio,
        posts: plainPosts
    });
});

module.exports = router;

