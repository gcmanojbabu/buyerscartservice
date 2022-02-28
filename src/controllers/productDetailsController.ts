import { Request, Response, NextFunction } from "express";
import { IConfig } from "../models/IConfig.model";
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require("../../config/keys").config;
const config = configs["APP_LEVEL_CONFIG"];
import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "./authController";
import { ProductDetails } from "../service/ProductDetails";

export async function addProductController(req: Request, res: Response, next: NextFunction) {
  const addProductRequest = req.body;
  const addProductResponse = await new ProductDetails().addProduct(addProductRequest);

  res.status(200).send({ status: "Success", addProductResponse });
}

export async function getProductByIdController(req: Request, res: Response, next: NextFunction) {
  console.log('inside getProductByIdController')
  const getProductByIdRequest = req.body;
  const getProductByIdResponse = await new ProductDetails().getProductById(getProductByIdRequest);

  res.status(200).send({ status: "Success", getProductByIdResponse });
}

export async function getProductsController(req: Request, res: Response, next: NextFunction) {
  console.log('inside getProductsController')
  const getProductsRequest = req.body;
  const getProductsResponse = await new ProductDetails().getProducts(getProductsRequest);

  res.status(200).send({ status: "Success", getProductsResponse });
}
