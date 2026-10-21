const express = require('express');
const router = express.Router();

router.get('/home', (req, res) => {
    res.render('home', {
        title: 'Square Social'
    });
});

module.exports = router;