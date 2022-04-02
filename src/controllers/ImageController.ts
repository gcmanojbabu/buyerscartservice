import { Request, Response, NextFunction } from "express";
import { IConfig } from "../models/IConfig.model";
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require("../../config/keys").config;
const config = configs["APP_LEVEL_CONFIG"];
import { v4 as uuidv4 } from "uuid";
var jwt = require("jsonwebtoken");
var fs = require("fs");
var privateKey = fs.readFileSync("certificates/jwt/private.key");

import { checkUserExist } from "./authController";
import { JwtToken } from "../service/jwt";
import { Feedback } from "../service/Feedback";
import { imageDetails } from "../service/Image";
const multer = require("multer");
// const upload = multer({ dest: "public/files" });
const path = require('path');

export async function addImageController(req: Request, res) {
  console.log('inside addImageController')
  // const addOrderRequest = 'req.body';
  const addImageResponse = await new imageDetails().addImage(req, 'res');

  res.status(200).send({ status: "Success", addImageResponse });
}

// const storage = multer.diskStorage({
//   destination: path.join(__dirname, '../public_html/', 'uploads'),
//   filename: function (req, file, cb) {
//     // null as first argument means no error
//     cb(null, Date.now() + '-' + file.originalname)
//   }
// })

// export async function imageController(req, res: Response, next: NextFunction) {
//   console.log('inside imageController')
//   const addFeedbackRequest = req;
//   // console.log('req', req)
//   console.log('req.file', req.file)
//   console.log('req.body', req.body)

//   // console.log('addFeedbackRequest', addFeedbackRequest)
//   const addFeedbackResponse = 'await new HandleImage().addImage(addFeedbackRequest);'

//   try {
//     // 'avatar' is the name of our file input field in the HTML form
//     let upload = multer({ storage: storage }).single('avatar');

//     upload(req, res, function (err) {
//       // req.file contains information of uploaded file
//       // req.body contains information of text fields

//       if (!req.file) {
//         return res.send('Please select an image to upload');
//       }
//       else if (err instanceof multer.MulterError) {
//         return res.send(err);
//       }
//       else if (err) {
//         return res.send(err);
//       }

//       const classifiedsadd = {
//         image: req.file.filename
//       };

//       console.log('req.file', req.file)
//       console.log('req.body', req.body)



//       // add to collection

//     });
//   } catch (err) { console.log(err) }

//   res.status(200).send({ status: "Success", addFeedbackResponse });
// }
