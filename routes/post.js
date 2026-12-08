const express = require('express');
const router = express.Router();

const db = require('./database');
const { requiredAuthenticateToken } = require('../jwt.js');

router.get('/create-post', requiredAuthenticateToken, async (req, res) => {

    const userId = req.user.id;
    const user = await db.getUser(userId);
    res.render('CreatePost', {
        title: 'Create Post',
        user: user.get({plain: true})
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

router.post('/api/posts', requiredAuthenticateToken, async (req, res) => {
    const authorId = req.user.id;
    await db.createPost(
        req.body.postText,
        authorId
    );

    res.redirect('/home');
});

module.exports = router;
