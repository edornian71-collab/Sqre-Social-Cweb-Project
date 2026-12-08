const express = require('express');
const db = require("./database");
const router = express.Router();
const { authenticateToken } = require('../jwt.js');

router.get('/home', async (req, res) => {

    const posts = await db.getAllPosts();

    // Convert Sequelize objects into plain JavaScript objects

    const plainPosts = posts.map(post => post.toJSON());

    res.render('home', {
        title: 'Square Social',
        posts : plainPosts
    });
});

module.exports = router;