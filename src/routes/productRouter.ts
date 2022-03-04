const router = require('express').Router();

import { addProductController, getProductByIdController, getProductsController } from '../controllers/productDetailsController';

router.post('/add', addProductController);

// router.post('/getById', getProductByIdController);
router.get('/product', getProductByIdController);

router.post('/get', getProductsController);

module.exports = router;
