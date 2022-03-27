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
import { HandleImage } from "../service/HandleImage";
const multer = require("multer");
const upload = multer({ dest: "public/files" });

export async function imageController(req: Request, res: Response, next: NextFunction) {
  const addFeedbackRequest = req.body;
  console.log('req', req)
  console.log('req.body', req.body)
  // console.log('req.file', req.file)
  // console.log('addFeedbackRequest', addFeedbackRequest)
  const addFeedbackResponse = await new HandleImage().addImage(addFeedbackRequest);
  // console.log(req.file)
  upload.single("myFile"), (req, res) => {
    // Stuff to be added later
    console.log(req.file);
    console.log('req.file', req.file)
  }


  res.status(200).send({ status: "Success", addFeedbackResponse });
}
