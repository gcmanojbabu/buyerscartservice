const router = require('express').Router();

import { healthStatus } from '../controllers/healthController';
const withAuth = require('../middlewares/authMiddleware')

router.get('/health', withAuth, healthStatus);

module.exports = router;
