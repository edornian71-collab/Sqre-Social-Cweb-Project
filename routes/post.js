const express = require('express');
const router = express.Router();

router.get('/post', (req, res) => {
    res.render('CreatePost' , {
        title: 'Create Post',
    });
});

module.exports = router;