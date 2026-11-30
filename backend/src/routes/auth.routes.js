
const express = require('express')
const {registerUser, loginUser} = require("../controllers/user.controller");
const authenticateToken = require('../middleware/auth.middleware');
const router = express.Router();


router.post('/register', registerUser);
router.post('/login',authenticateToken,loginUser);

module.exports = router;