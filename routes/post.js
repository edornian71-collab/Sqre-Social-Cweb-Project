const express = require('express');
const router = express.Router();

const db = require('./database');
const { authenticateToken } = require('../jwt.js');

router.get('/create-post', authenticateToken, (req, res) => {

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

router.post('/api/posts', authenticateToken, async (req, res) => {
    const authorId = req.user.id;
    await db.createPost(
        req.body.postText,
        authorId
    );

    res.redirect('/home');
});

module.exports = router;
