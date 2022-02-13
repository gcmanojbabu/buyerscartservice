const router = require('express').Router();

// import { healthStatus } from '../controllers/healthController';
import { auth } from '../controllers/authController';

router.post('/create', auth);

router.post('/login', auth);

router.post('/otp', auth);

module.exports = router;
