require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;
const passport = require('passport');
const {Strategy: JwtStrategy, ExtractJwt} = require('passport-jwt')
const { User } = require('./routes/database.js')
const jwt = require('jsonwebtoken');


async function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    console.log(authHeader);
    const token = authHeader && authHeader.split(' ')[1];
    console.log(token);

    if (token === null) {
        return res.status(401).send("Token is required.");
    }

    await jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).send("Invalid token.");
        req.user = user.user;
        next();
    })

}

const opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: JWT_SECRET
}

passport.use(new JwtStrategy(opts, async (jwt_payload, done) => {
    try {
        const user = await User.findByPk(jwt_payload.id)
        if (!user) return done(null, false);
        return done(null, jwt_payload);
    } catch (err) {
        return done(err, false);
    }
}));


module.exports = { jwt, passport, authenticateToken };