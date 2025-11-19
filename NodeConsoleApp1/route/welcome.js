const express = require('express');
const router = express.Router();
const {getAllbook, findBookBytitle, getBetweenBook} = require('../serives/bookserive');
const path = require('path');

router.post('/books', async (req, res) => {
    const {page, lastpage} = req.body;
    const books = await getBetweenBook(page, lastpage);
    res.json(books);
})
// app.js


module.exports = router;