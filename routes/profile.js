const express = require('express');
const db = require("./database");
const router = express.Router();

router.get('/profile', async (req, res) => {

    const userId =  1;

    const user = await db.getUser(userId);
    const posts = await db.getPostsByAuthor(userId);


    res.render('Profile', {
        title: 'Profile',
        displayName: user.displayName,
        bio: user.bio,
        posts: posts
    });
});

module.exports = router;

