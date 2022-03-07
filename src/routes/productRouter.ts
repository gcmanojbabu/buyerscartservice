const router = require('express').Router();

import { addProductController, getProductByIdController, getProductsBySearchController, getProductsController } from '../controllers/productController';
import { addFeedbackController, getFeedbacksByIdController } from '../controllers/feedbackController';

router.post('/add', addProductController);

router.get('/:productId', getProductByIdController);

router.post('/get', getProductsController); // by list of productId 
router.post('/getBySearch', getProductsBySearchController); // by searchterm 

router.post('/addFeedback', addFeedbackController);
router.get('/getFeedbacks/:productId', getFeedbacksByIdController);

module.exports = router;
