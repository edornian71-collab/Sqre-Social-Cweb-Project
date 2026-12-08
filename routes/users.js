const express = require('express');
const router = express.Router();

const db = require('./database');
const {User} = require("./database");

router.get('/api/users', async (req, res) => {
    if (!req.query.userId) {
        const users = await db.getAllUsers();
        return res.json(users);
    }
    if (req.query.userId.trim() === '') {
        return res.status(400).json({
            error: 'Empty userId'
        });
    }
    if (isNaN(parseInt(req.query.userId.trim()))) {
        return res.status(400).json({
            error: 'userId must be a number.'
        })
    }
    const users = await db.getUser(req.query.userId);
    res.json(users);
})

module.exports = router;