const express = require('express');
const router = express.Router();

router.get('/comments', (req, res) => {
    res.render('comentsOnpost', {
        title: 'Comments'
    });
});

module.exports = router;