const router = require('express').Router();
//
const express = require('express')
const app = express();
const path = require('path');
const cors = require('cors');
const port = process.env.PORT || 8080;
const multer = require('multer');
const { withAuth } = require('../middlewares/authMiddleware')


import { addProductController, getProductByIdController, getProductsBySearchController, getProductsController } from '../controllers/productController';
import { addFeedbackController, getFeedbacksByIdController } from '../controllers/feedbackController';
import { addCartController, deleteCartController, getCartController, updateCartController } from '../controllers/cartController';
import { addOrderController, getOrdersController } from '../controllers/orderController';
import { addImageController } from '../controllers/ImageController';
import { addProductCollectionController, getProductCollectionController } from '../controllers/productCollectionController';
import { addProductImage } from '../service/Image';

// // product
// router.post('/add', withAuth('admin'), addProductController);
// router.get('/:productId', getProductByIdController);
// router.post('/get', getProductsController); // by list of productId     
// router.post('/getBySearch', getProductsBySearchController); // by searchterm 

// // feedback
// router.post('/addFeedback', withAuth(), addFeedbackController);
// router.get('/getFeedbacks/:productId', getFeedbacksByIdController);

// // cart
// // router.post('/addCart', withAuth(), addCartController);
// router.post('/addCart', addCartController);
// // router.post('/getCart', withAuth(), getCartController);
// router.post('/getCart', getCartController);
// router.post('/updateCart', withAuth(), updateCartController);
// // router.post('/deleteCart', withAuth(), deleteCartController);
// router.post('/deleteCart', deleteCartController);

// // order
// router.post('/addOrder', withAuth(), addOrderController);
// router.post('/getOrder', withAuth(), getOrdersController);

// // image
// // router.post('/image', addImageController);
// router.post('/image', withAuth('admin'), addProductImage);

// //productCollection
// router.post('/addProductCollection', withAuth('admin'), addProductCollectionController);
// router.post('/getProductCollection', getProductCollectionController);


// product
router.post('/add', withAuth('admin'), addProductController);
router.get('/:productId', getProductByIdController);
router.post('/get', getProductsController); // by list of productId     
router.post('/getBySearch', getProductsBySearchController); // by searchterm 

// feedback
router.post('/addFeedback', withAuth(), addFeedbackController);
router.get('/getFeedbacks/:productId', getFeedbacksByIdController);

// cart
router.post('/addCart', withAuth(), addCartController);
router.post('/getCart', withAuth(), getCartController);
router.post('/updateCart', withAuth(), updateCartController);
router.post('/deleteCart', withAuth(), deleteCartController);

// order
router.post('/addOrder', withAuth(), addOrderController);
router.post('/getOrder', withAuth(), getOrdersController);

// image
// router.post('/image', addImageController);
router.post('/image', withAuth('admin'), addProductImage);

//productCollection
router.post('/addProductCollection', withAuth('admin'), addProductCollectionController);
router.post('/getProductCollection', getProductCollectionController);

module.exports = router;
