const express = require('express');
const router = express.Router();
const { registerUser, loginUser ,changePassword} = require('../controllers/auth-controller');
const authmiddleware=require('../middleware/auth-middleware');


router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/reset',authmiddleware,changePassword);

module.exports = router;