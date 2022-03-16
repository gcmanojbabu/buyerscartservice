const router = require('express').Router();

import { addProductController, getProductByIdController, getProductsBySearchController, getProductsController } from '../controllers/productController';
import { addFeedbackController, getFeedbacksByIdController } from '../controllers/feedbackController';
import { addCartController, getCartController, updateCartController } from '../controllers/cartController';

// product
router.post('/add', addProductController);
router.get('/:productId', getProductByIdController);
router.post('/get', getProductsController); // by list of productId 
router.post('/getBySearch', getProductsBySearchController); // by searchterm 

// feedback
router.post('/addFeedback', addFeedbackController);
router.get('/getFeedbacks/:productId', getFeedbacksByIdController);

// cart
router.post('/addCart', addCartController);
router.post('/getCart', getCartController);
router.post('/updateCart', updateCartController);

module.exports = router;
