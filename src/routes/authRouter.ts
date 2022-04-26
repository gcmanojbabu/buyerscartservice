const router = require('express').Router();

import { authController, loginController, logoutController, signUpController } from '../controllers/authController';
import { otpController } from '../controllers/otpController';
const { withAuth } = require('../middlewares/authMiddleware')

// router.post('/login', authController);
router.post('/login', loginController);
router.post('/signUp', signUpController);
// router.post('/logout', withAuth(), logoutController);
router.post('/logout', logoutController);
router.post('/otp', otpController);

module.exports = router;

