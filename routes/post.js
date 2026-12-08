const express = require('express');
const router = express.Router();

const db = require('./database');

router.get('/create-post', (req, res) => {

    res.render('CreatePost', {
        title: 'Create Post'
    });
});


router.get('/api/posts', async (req, res) => {
    let posts = [];
    if (req.query.id !== undefined) {
        posts = await db.getPostsByAuthor(req.query.id);
        res.json(posts);
    }
    posts = await db.getAllPosts();
    res.json(posts);
})

router.post('/api/posts', async (req, res) => {

    const authorId = 1; // we  need to have current  session user go here, or person logged in.

    await db.createPost(
        req.body.postText,
        authorId
    );

    //goes to path of the homefeed.
    res.redirect('/home');
});

module.exports = router;
