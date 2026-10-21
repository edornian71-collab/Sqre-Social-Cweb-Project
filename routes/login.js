require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;
const express = require('express');
const router = express.Router();
const { signIn, getUserInfo } = require('./database.js');
const { jwt } = require('../jwt.js');

router.get('/login', (req, res) => {
    res.render('login',{
        title: 'Login',

    });
});

router.post('/api/login', (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    signIn(username, password).then(async r => {
        if (r === true) {
            const user = await getUserInfo(username);

            const token = jwt.sign({id: user.userId}, process.env.JWT_SECRET, {expiresIn: '1h'}, (err, token) => {
                if (err) {
                    res.status(500).send("Failed to generate token.");
                }
                else {
                    res.cookie('token', token, { httpOnly: true, maxAge: 60 * 60 * 1000 });
                    res.json({ token: token });
                }
            });


        } else {
            res.status(401).render('login', {
                title: 'Login Failed'
            });
        }
    }).catch((e) => {
        console.error(e);
        res.status(500).send("Error");
    })

})

module.exports = router;