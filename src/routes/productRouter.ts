const router = require('express').Router();

import { productDetailsController } from '../controllers/productDetailsController';

router.post('/add', productDetailsController);

module.exports = router;
