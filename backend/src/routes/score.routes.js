const express = require('express');
const authenticateToken = require('../middleware/auth.middleware');
const submitScore = require('../controllers/score.controller')

const router = express.Router();

router.post("/score", authenticateToken,submitScore);

module.exports = router;



