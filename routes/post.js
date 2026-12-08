const express = require('express');
const router = express.Router();

const db = require('./database');
const { authenticateToken } = require('../jwt.js');

router.get('/CreatePost', authenticateToken, (req, res) => {
    res.render('CreatePost', {
        title: 'Create Post'
    });
});

router.post('/create', authenticateToken, async (req, res) => {
    const authorId = req.user.id;

    await db.createPost(
        req.body.postText,
        authorId
    );

    res.redirect('/home');
});

module.exports = router;
