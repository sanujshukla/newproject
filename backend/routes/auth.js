const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');


router.post('/register', register);
router.post('/login', login);


// Placeholder for Aadhaar authentication integration
// router.post('/aadhaar-verify', async (req,res) => { /* Implement provider API call */ });


module.exports = router;