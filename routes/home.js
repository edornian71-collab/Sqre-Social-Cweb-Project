const express = require('express');
const db = require("./database");
const router = express.Router();

router.get('/homefeed', async (req, res) => {

    const posts = await db.getAllPosts();

    res.render('home', {
        title: 'Square Social',
        posts
    });
});

module.exports = router;