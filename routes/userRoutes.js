const express = require('express');
const { getCurrentUser } = require('../controllers/userController');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', verifyToken, getCurrentUser);

module.exports = router;
