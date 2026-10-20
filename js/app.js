const express = require('express');
const exphbs = require('express-handlebars');
const app = express();
const helmet =require('helmet');
const path = require('path');
const cookieParser = require('cookie-parser')


app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars');

app.get('/', (req, res) => {
  //renders the handlebar login
    res.render('login', {
        title: "Login",
        username: "username",
        password: "password",

    });
});





//connection to the sql database
const sequelize = new({

    dialect: 'sqlite',

    storage: 'example'
});