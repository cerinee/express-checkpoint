const express = require("express");
const router = express.Router();
const path = require("path");

router.get('/', (req, res) => {
    res.send('Server is working');
});

router.get('/home', (req, res) => {
    res.sendFile(path.resolve(__dirname, "../pages/home.html"));
});

router.get('/services', (req, res) => {
    res.sendFile(path.resolve(__dirname, "../pages/services.html"));
});

router.get('/contact', (req, res) => {
    res.sendFile(path.resolve(__dirname, "../pages/contact.html"));
});

module.exports = router;
