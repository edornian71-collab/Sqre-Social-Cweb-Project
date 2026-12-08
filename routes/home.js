const express = require('express');
const db = require("./database");
const router = express.Router();
const { requiredAuthenticateToken,  } = require('../jwt.js');
const {optionalAuthenticateToken} = require("../jwt");

router.get('/home', optionalAuthenticateToken, async (req, res) => {
    const posts = await db.getAllPosts();

    // Convert each post to a plain object and add its comment count, waiting for all counts to finish.
    const plainPosts = await Promise.all(posts.map(async post => ({
        ...post.toJSON(),
        commentCount: await db.countCommentsByPost(post.postId)
    })));

    if (req.user) {
        const user = await db.getUser(req.user.id);
        const userName = user.get("displayName");
        return res.render('home', {
            title: 'Square Social',
            posts : plainPosts,
            currentUsername: userName,
            userId: req.user.id,
            profilePicture: user.profilePicture,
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