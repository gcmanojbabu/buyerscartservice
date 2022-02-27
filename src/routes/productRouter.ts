const router = require('express').Router();

import { addProductController, getProductByIdController } from '../controllers/productDetailsController';

router.post('/add', addProductController);

router.post('/getById', getProductByIdController);

module.exports = router;
