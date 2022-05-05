import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";
import { IConfig } from '../models/IConfig.model';
const config: IConfig = require('./../../config/keys').config;

const moment = require("moment");
const sessionDetails = require("../models/ISessionDetails.model");
const feedbackDetails = require("../models/IFeedbackDetails.model");

const multer = require("multer");
const path = require('path');
const fs = require('fs')

const storage = multer.diskStorage({
  destination: function (req, file, callback) {
    const { folderName } = req.body

    // var dir = path.join(__dirname, '../../public/files/productImages', folderName);
    var dir = path.join(config.APP_LEVEL_CONFIG.productDir, folderName);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }

    // callback(null, path.join(__dirname, '../../public/files/productImages', folderName));
    callback(null, path.join(config.APP_LEVEL_CONFIG.productDir, folderName));
  },
  filename: function (req, file, cb) {
    console.log("heelo file")
    let fileName = path.join(uuidv4() + '.jpg');
    // null as first argument means no error
    cb(null, fileName)
  }
})

// export class imageDetails {
export async function addProductImage(req: any, res) {
  console.log('inside addProductImage')
  console.log('config.APP_LEVEL_CONFIG.productDir', config.APP_LEVEL_CONFIG.productDir)
  // try {
  // 'image' is the name of our file input field in the HTML form
  let upload = multer({ storage: storage }).array('image');

  upload(req, res, function (err) {

    if (!req.files) {
      return res.send('Please select an image to upload');
    }
    else if (err instanceof multer.MulterError) {
      return res.send(err);
    }
    else if (err) {
      return res.send(err);
    }

    console.log('req.files', req.files)
    let responseData: any = req.files;
    let fileDetailsTemp = []

    responseData.forEach((element, index) => {
      element = {
        order: index,
        path: req.body.folderName + '/' + element.filename,
      }
      console.log('element', element)
      fileDetailsTemp.push(element)
    });

    responseData = fileDetailsTemp

    // res.send(req.files)
    res.status(200).send({ status: "Success", data: responseData, message: 'image added successfully' });

  });

  // } catch (err) { console.log(err) }

}
// }

