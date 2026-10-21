const express = require('express');
const router = express.Router();


router.get('/post', async (req, res) => {
    const post = await Posts.FindbyPk(postId,{raw : true});

    res.render('CreatePost' , {
        postText: 'Post',

    });
});

module.exports = router;