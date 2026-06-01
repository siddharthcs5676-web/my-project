var express = require('express');
var router = express.Router();

let bookTitle = "";
let bookPages = "";

// Home Page
router.get('/', function(req, res) {
    res.render('home');
});

// Add Book Page
router.get('/addBook', function(req, res) {
    res.render('addBook');
});

// Form Submission
router.post('/addBook', function(req, res) {
    bookTitle = req.body.title;
    bookPages = req.body.pages;

    res.redirect('/thankyou');
});

// Thank You Page
router.get('/thankyou', function(req, res) {
    res.render('thankyou');
});

// Show Title
router.get('/title', function(req, res) {
    res.render('title', { title: bookTitle });
});

// Show Pages
router.get('/pages', function(req, res) {
    res.render('pages', { pages: bookPages });
});

module.exports = router;