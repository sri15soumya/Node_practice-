const express=require("express");
const router=express.Router();
const {
    getAllBooks,
    getsingleBook,
    addnewBook,
    updatenewBooks,
    deletnewBooks
} = require('../controllers/book-controller');

//all routes will be defined here

router.get('/get',getAllBooks);
router.get('/:id',getsingleBook);
router.post('/add',addnewBook);
router.put('/update/:id',updatenewBooks);
router.delete('/delete/:id',deletnewBooks);

module.exports=router;