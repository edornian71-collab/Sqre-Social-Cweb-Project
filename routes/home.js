const express = require('express');
const db = require("./database");
const router = express.Router();
const { requiredAuthenticateToken,  } = require('../jwt.js');
const {optionalAuthenticateToken} = require("../jwt");

router.get('/home', optionalAuthenticateToken, async (req, res) => {
    const posts = await db.getAllPosts();
    const plainPosts = posts.map(post => post.toJSON());
    if (req.user) {
        const user = await db.getUser(req.user.id);
        const userName = user.get("displayName");
        return res.render('home', {
            title: 'Square Social',
            posts : plainPosts,
            currentUsername: userName,
            loggedIn: true
        });
    }


    // Convert Sequelize objects into plain JavaScript objects



    res.render('home', {
        title: 'Square Social',
        posts : plainPosts,
        loggedIn: false
    });
});

module.exports = router;