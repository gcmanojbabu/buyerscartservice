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
import { addCartController, getCartController, updateCartController } from '../controllers/cartController';
import { addOrderController, getOrdersController } from '../controllers/orderController';
import { imageController } from '../controllers/ImageController';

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

// order
router.post('/addOrder', addOrderController);
router.post('/getOrder', getOrdersController);

// image
const storage = multer.diskStorage({
    destination: path.join(__dirname, '../public_html/', 'uploads'),
    filename: function (req, file, cb) {
        // null as first argument means no error
        cb(null, Date.now() + '-' + file.originalname)
    }
})

router.post('/image', imageController);
// // image
// const storage = multer.diskStorage({
//     destination: path.join(__dirname, '../public_html/', 'uploads'),
//     filename: function (req, file, cb) {
//         // null as first argument means no error
//         cb(null, Date.now() + '-' + file.originalname)
//     }
// })

// router.post('/image', async (req, res) => {
//     try {
//         // 'avatar' is the name of our file input field in the HTML form
//         let upload = multer({ storage: storage }).single('avatar');

//         upload(req, res, function (err) {
//             // req.file contains information of uploaded file
//             // req.body contains information of text fields

//             if (!req.file) {
//                 return res.send('Please select an image to upload');
//             }
//             else if (err instanceof multer.MulterError) {
//                 return res.send(err);
//             }
//             else if (err) {
//                 return res.send(err);
//             }

//             const classifiedsadd = {
//                 image: req.file.filename
//             };

//         });
//     } catch (err) { console.log(err) }
// });

module.exports = router;
