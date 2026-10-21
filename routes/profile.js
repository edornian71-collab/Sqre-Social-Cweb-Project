const express = require('express');
const db = require("./database");
const router = express.Router();


router.get('/profile', async (req, res) => {

    const userId =  1;

    const posts = await db.getPostsByAuthor(userId);

    res.render('Profile', {
        title: 'Profile',
        displayName: 'Profile',
        bio: 'Profile',
        posts: posts
    });
});

module.exports = router;

