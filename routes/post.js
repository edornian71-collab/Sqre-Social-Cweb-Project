const express = require('express');
const router = express.Router();

const db = require('./database');

router.get('/CreatePost', (req, res) => {

    res.render('CreatePost', {
        title: 'Create Post'
    });
});


router.post('/create', async (req, res) => {

    const authorId = 1; // we  need to have current  session user go here, or person logged in.

    await db.createPost(
        req.body.postText,
        authorId
    );

    //goes to path of the homefeed.
    res.redirect('/homefeed');
});

module.exports = router;
