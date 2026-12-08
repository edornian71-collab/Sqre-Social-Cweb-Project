require('dotenv').config();
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

function authenticateToken(req, res, next) {
    res.set('Cache-Control', 'no-store');
    const token = req.cookies.token;


    if (!token) {
        return res.redirect('/login');
    }

    jwt.verify(token, JWT_SECRET, (err, payload) => {
        if (err) {
            res.clearCookie('token');
            return res.redirect('/login');
        }
        req.user = payload; // { id, iat, exp }
        next();
    });
}

module.exports = { jwt, authenticateToken };