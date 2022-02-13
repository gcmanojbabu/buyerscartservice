const router = require('express').Router();

// import { healthStatus } from '../controllers/healthController';
import { authController } from '../controllers/authController';

router.post('/login', authController);

router.post('/login/google', authController);

module.exports = router;

