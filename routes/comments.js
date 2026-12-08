const express = require('express');
const router = express.Router();
const db = require('./database');
const { requiredAuthenticateToken, optionalAuthenticateToken } = require('../jwt.js');

// Show one post with its comments. Anyone can view; the login state decides if the comment form appears.
router.get('/comments/:postId', optionalAuthenticateToken, async (req, res) => {
    // Load the post named in the URL, or stop with a 404 if it doesn't exist
    const post = await db.getPost(req.params.postId);
    if (!post) return res.status(404).send('Post not found');

    // Load every comment on that post, with each commenter's name
    const comments = await db.getCommentsByPost(post.postId);

    // Send the post, comments, count and login state to the view
    res.render('commentsOnpost', {
        title: 'Comments',
        post: post.toJSON(),
        comments: comments.map(c => c.toJSON()),
        commentCount: comments.length,
        loggedIn: !!req.user // true only if a valid token set req.user
    });
});

// Save a new comment on a post. Only logged-in users can reach this route.
router.post('/comments/:postId', requiredAuthenticateToken, async (req, res) => {
    // Read the comment text from the form, defaulting to empty and trimming extra spaces
    const text = (req.body.commentText || '').trim();

    // Save it only if something was typed, using the post id from the URL and the logged-in user's id
    if (text) {
        await db.createComment(text, req.params.postId, req.user.id);
    }

    // Go back to the post's page, where the new comment shows up
    res.redirect('/comments/' + req.params.postId);
});

module.exports = router;