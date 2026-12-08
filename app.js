require('dotenv').config();
const express = require('express');
const exphbs = require('express-handlebars');
const app = express();
const helmet = require('helmet');
const multer = require('multer');
const path = require('path');
const cookieParser = require('cookie-parser')
const { passport, requiredAuthenticateToken } = require('./jwt.js');



app.engine('handlebars', exphbs.engine({
    helpers: {
        initials: name => (name || '').slice(0, 2).toUpperCase()
    }
}))
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));


app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
app.use(passport.initialize());

app.use(
    helmet.contentSecurityPolicy({
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
        },
    })
);
const registerRoutes = require('./routes/register');
const loginRoutes = require('./routes/login');
const profileRoutes = require('./routes/profile');
const postRoutes = require('./routes/post');
const commentRoutes = require('./routes/comments');
const homeRoutes = require('./routes/home.js');
const userRoutes = require('./routes/users.js');
app.use(registerRoutes);
app.use(loginRoutes);
app.use(profileRoutes);
app.use(postRoutes);
app.use(commentRoutes);
app.use(homeRoutes);
app.use(userRoutes);



app.listen(3000, () => {
    console.log('Server started on port 3000');
});