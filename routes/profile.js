const express = require('express');
const router = express.Router();

router.get('/profile', (req, res) => {
    res.render('Profile',{
        title: 'Profile',
        displayName: 'Profile',
        bio: 'Profile'
    });
});

module.exports = router;