import { Request, Response, NextFunction } from "express";
import { IConfig } from "../models/IConfig.model";
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require("../../config/keys").config;
const config = configs["APP_LEVEL_CONFIG"];
import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "./authController";
import { ProductDetails } from "../service/ProductDetails";

export async function productDetailsController(req: Request, res: Response, next: NextFunction) {
  const productDetailsRequest = req.body;
  const productDetailsResponse = await new ProductDetails().addProduct(productDetailsRequest);
  res.status(200).send({ status: "Success", productDetailsResponse });
}
