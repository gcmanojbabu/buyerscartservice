const router = require('express').Router();

import { authController, logoutController } from '../controllers/authController';
import { otpController } from '../controllers/otpController';

router.post('/login', authController);
router.post('/logout', logoutController);
router.post('/otp', otpController);

router.post('/login/google', authController);

module.exports = router;

