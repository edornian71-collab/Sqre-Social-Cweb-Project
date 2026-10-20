const express = require('express');
const exphbs = require('express-handlebars');
const app = express();
const helmet =require('helmet');
const path = require('path');
const cookieParser = require('cookie-parser')


app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars');
app.set('Views', path.join(__dirname, 'Views'));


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


//connection to the sql database
const sequelize = new({

    dialect: 'sqlite',

    storage: 'example'
});


app.listen(3000, () => {
    console.log("Server is running on port 3000");
})