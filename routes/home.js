const express = require('express');
const db = require("./database");
const router = express.Router();
const { requiredAuthenticateToken,  } = require('../jwt.js');
const {optionalAuthenticateToken} = require("../jwt");

router.get('/home', optionalAuthenticateToken, async (req, res) => {

    const posts = await db.getAllPosts();
    const user = await db.getUser(req.user.id)
    const userName = user.get("displayName");


    // Convert Sequelize objects into plain JavaScript objects

    const plainPosts = posts.map(post => post.toJSON());

    res.render('home', {
        title: 'Square Social',
        posts : plainPosts,
        currentUsername: userName
    });
});

module.exports = router;