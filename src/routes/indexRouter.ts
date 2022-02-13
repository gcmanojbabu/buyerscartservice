const router = require('express').Router();

// import { healthStatus } from '../controllers/healthController';
import { healthStatus } from '../controllers/healthController';

router.get('/health', healthStatus);

module.exports = router;
