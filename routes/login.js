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
    const { username, password } = req.body;

    signIn(username, password).then(async ok => {
        if (!ok) {
            return res.status(401).render('login', {
                title: 'Login Failed',
                error: "Incorrect username or password"
            });
        }
        const user = await getUserInfo(username);
        const token = jwt.sign({ id: user.userId }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token, { httpOnly: true, maxAge: 60 * 60 * 1000 });
        res.redirect('/home');
    }).catch(e => {
        console.error(e);
        res.status(500).send("Error");
    });
});

router.get('/api/logout', (req, res) => {
    res.clearCookie('token', { httpOnly: true, path: '/' });
    res.status(200).redirect('/login');
});

module.exports = router;