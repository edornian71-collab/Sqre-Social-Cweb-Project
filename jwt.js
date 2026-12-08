require('dotenv').config();
const jwt = require('jsonwebtoken');
const passport = require('passport');
const { Strategy: JwtStrategy } = require('passport-jwt');
const { User } = require('./routes/database.js');

const JWT_SECRET = process.env.JWT_SECRET;

const cookieExtractor = req => (req && req.cookies) ? req.cookies.token : null;

passport.use(new JwtStrategy(
    { jwtFromRequest: cookieExtractor, secretOrKey: JWT_SECRET },
    async (payload, done) => {
        try {
            const user = await User.findByPk(payload.id);
            if (!user) return done(null, false);
            return done(null, { id: user.userId });
        } catch (err) {
            return done(err, false);
        }
    }
));

function requiredAuthenticateToken(req, res, next) {
    res.set('Cache-Control', 'no-store');
    passport.authenticate('jwt', { session: false }, (err, user) => {
        if (err || !user) {
            res.clearCookie('token');
            return res.redirect('/login');
        }
        req.user = user;
        next();
    })(req, res, next);
}
function optionalAuthenticateToken(req, res, next) {
    res.set('Cache-Control', 'no-store');
    passport.authenticate('jwt', { session: false }, (err, user) => {
        if (err || !user) {
            return next();
        }
        req.user = user;
        next();
    })(req, res, next);
}

module.exports = { jwt, passport, requiredAuthenticateToken, optionalAuthenticateToken };