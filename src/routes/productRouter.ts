const router = require('express').Router();
//
const express = require('express')
const app = express();
const path = require('path');
const cors = require('cors');
const port = process.env.PORT || 8080;
const multer = require('multer');
//

import { addProductController, getProductByIdController, getProductsBySearchController, getProductsController } from '../controllers/productController';
import { addFeedbackController, getFeedbacksByIdController } from '../controllers/feedbackController';
import { addCartController, deleteCartController, getCartController, updateCartController } from '../controllers/cartController';
import { addOrderController, getOrdersController } from '../controllers/orderController';
import { addImageController } from '../controllers/ImageController';
import { addProductCollectionController, getProductCollectionController } from '../controllers/productCollectionController';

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
router.post('/deleteCart', deleteCartController);

// order
router.post('/addOrder', addOrderController);
router.post('/getOrder', getOrdersController);

// image
router.post('/image', addImageController);

//productCollection
router.post('/addProductCollection', addProductCollectionController);
router.post('/getProductCollection', getProductCollectionController);

module.exports = router;
