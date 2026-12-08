const express = require('express');
const router = express.Router();
const { makeNewUser } = require("./database.js")
const { UniqueConstraintError } = require("sequelize");

router.get('/register', (req, res) => {
    res.render('Register');
})
router.post('/api/signup', (req, res) => {
    const displayName = req.body.displayName;
    const username = req.body.username;
    const password = req.body.password;
    console.log(username, password);

    makeNewUser(username, password, displayName).then(r => {
        res.sendStatus(200);
    }).catch(e => {
        if (e instanceof UniqueConstraintError) {
            res.status(400).send("Username already exists, please try again.")
        }
    });



});
module.exports = router;