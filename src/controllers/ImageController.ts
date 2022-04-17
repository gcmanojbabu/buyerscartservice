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
// import { imageDetails } from "../service/Image";
const multer = require("multer");
// const upload = multer({ dest: "public/files" });
const path = require('path');

export async function addImageController(req: Request, res: Response) {
  console.log('inside addImageController')
  // const addImageResponse = await new imageDetails().addProductImage(req, res);
  // let responseData: any = true;
  // console.log('responseData', addImageResponse)

  // res.status(200).send({ status: "Success", data: responseData, message: 'image added successfully' });
}
