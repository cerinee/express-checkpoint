var express = require('express');
var app = express();
var router = require('./routes/page');
var path = require('path');


function workingHours(req, res, next) {
    const currentHour = new Date().getHours();
    const currentDay = new Date().getDay();
    if (currentDay === 0 || currentDay === 6) {
        res.status(403).send('Sorry, we are closed on weekends. Our working days are from Monday to Friday.');
    }else if (currentHour < 9 || currentHour >= 17) {
        res.status(403).send('Sorry, we are closed. Our working hours are from 9 AM to 5 PM.');
    }else {
        next();
    }
} 
app.use(workingHours);
app.use(express.json());
app.use(express.static('public'));
app.use('/', router);
app.listen(3000, function() {
    console.log('Server is running on port 3000');
});


