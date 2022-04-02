import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const sessionDetails = require("../models/ISessionDetails.model");
const feedbackDetails = require("../models/IFeedbackDetails.model");

const multer = require("multer");
const path = require('path');

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../../public/files/products/05/', 'pics'),
  filename: function (req, file, cb) {
    // null as first argument means no error
    cb(null, Date.now() + '-' + file.originalname)
  }
})

export class imageDetails {
  async addImage(req: any, res) {
    console.log('inside addImage')
    const addFeedbackRequest = req;
    // console.log('addFeedbackRequest', addFeedbackRequest)
    const addFeedbackResponse = 'await new HandleImage().addImage(addFeedbackRequest);'

    try {
      // 'productImageThumb' is the name of our file input field in the HTML form
      let upload = multer({ storage: storage }).single('productImageThumb');

      upload(req, res, function (err) {
        // req.file contains information of uploaded file
        // req.body contains information of text fields

        // if (!req.file) {
        //   return res.send('Please select an image to upload');
        // }
        // else if (err instanceof multer.MulterError) {
        //   return res.send(err);
        // }
        // else if (err) {
        //   return res.send(err);
        // }

        const classifiedsadd = {
          image: req.file.filename
        };

        console.log('req.file', req.file)

        // add to collection

      });
    } catch (err) { console.log(err) }

  }
}
