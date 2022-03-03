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
import { ProductDetails } from "../service/ProductDetails";
import { JwtToken } from "../service/jwt";

export async function addProductController(req: Request, res: Response, next: NextFunction) {
  const addProductRequest = req.body;
  const addProductResponse = await new ProductDetails().addProduct(addProductRequest);

  res.status(200).send({ status: "Success", addProductResponse });
}

export async function getProductByIdController(req: Request, res: Response, next: NextFunction) {
  console.log('inside getProductByIdController')
  console.log('req.params.prodcutId', req.params.prodcutId)
  const getProductByIdRequest = {
    productId: req.params.prodcutId
  }

  // const getProductByIdRequest = req.body
  const getProductByIdResponse = await new ProductDetails().getProductById(getProductByIdRequest);

  // res.status(200).send({ status: "Success", getProductByIdResponse });

  try {
    let responseData: any = getProductByIdResponse;

    console.log('token.message[0].getProductByIdResponse', responseData.message[0].getProductByIdResponse);
    responseData = responseData.message[0].getProductByIdResponse

    responseData = {
      productId: responseData.productId,
      name: responseData.name,
      price: responseData.price,
      information: responseData.information,
      desc: responseData.desc,
      media: responseData.media,
      discountId: responseData.discountId,
      categoryId: responseData.categoryId,
      status: responseData.status,
      relatedProductsId: responseData.relatedProductsId,
      addonDetails: responseData.addonDetails,
      variation: responseData.variation,
      sellerId: responseData.sellerId,
    }

    res.status(200).send({ status: "Success", data: responseData, message: 'got product details successfully' });
  }
  catch (error) {
    console.log(error);
    res.status(500).send({ status: "Error" });
  }
}

export async function getProductsController(req: Request, res: Response, next: NextFunction) {
  console.log('inside getProductsController')
  const getProductsRequest = req.body;
  const getProductsResponse = await new ProductDetails().getProducts(getProductsRequest);

  res.status(200).send({ status: "Success", getProductsResponse });
}
