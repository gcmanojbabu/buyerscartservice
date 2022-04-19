const router = require('express').Router();

import { authController, logoutController, signUpController } from '../controllers/authController';
import { otpController } from '../controllers/otpController';
const { withAuth } = require('../middlewares/authMiddleware')

router.post('/login', authController);
router.post('/signUp', signUpController);
// router.post('/logout', withAuth(), logoutController);
router.post('/logout', logoutController);
router.post('/otp', otpController);

// router.post('/login/google', authController);

module.exports = router;

