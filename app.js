require('dotenv').config();
const express = require('express');
const exphbs = require('express-handlebars');
const app = express();
const helmet =require('helmet');
const path = require('path');
const cookieParser = require('cookie-parser')
const JWT_SECRET = process.env.JWT_SECRET;
const passport = require('passport');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;

const {signIn, makeNewUser} = require('./routes/database.js');
const {UniqueConstraintError} = require("sequelize");

app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars');
app.set('Views', path.join(__dirname, 'Views'));

app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.get('/', (req, res) => {
  //renders the handlebar login
    res.render('login', {
        title: "Login",
        username: "username",
        password: "password",

    });
});

app.get('/', (req, res) => {
    //renders the handlebar login
    res.render('main', {
        title: "Square Social",
        //buttons for navigation
        buttons : [
            {
                text: "Home",
                link: "/Views/layouts/home",
            },
            {
                text: "Profile",
                link: "/Views/Profile"
            },
            {
                text: "Create Post",
                link: "/Views/CreatePost"
            }
        ]


    });
});


app.get('/', (req, res) => {
    //renders the handlebar login
    res.render('Profile', {
        title: "Your Profile",
        //buttons for navigation
        buttons : [
            {
                text: "Home",
                link: "/Views/layouts/home",
            },
            {
                text: "Profile",
                link: "/Views/Profile"
            },
            {
                text: "Create Post",
                link: "/Views/CreatePost"
            }
        ],
        bio : " ",



    });
});

app.post('/api/signup', (req, res) => {
    const displayName = req.body.displayName;
    const username = req.body.username;
    const password = req.body.password;

    makeNewUser(username, password, displayName).then(r => {
        res.sendStatus(200);
    }).catch(e => {
        if (e instanceof UniqueConstraintError) {
            res.status(400).send("Username already exists, please try again.")
        }
    });



});


app.listen(3000, () => {
    console.log("Server is running on port 3000");
})