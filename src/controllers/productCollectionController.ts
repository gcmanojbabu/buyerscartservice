import { Request, Response, NextFunction } from "express";
import { IConfig } from "../models/IConfig.model";
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require("../../config/keys").config;
const config = configs["APP_LEVEL_CONFIG"];
var jwt = require("jsonwebtoken");
var fs = require("fs");
var privateKey = fs.readFileSync("certificates/jwt/private.key");

import { checkUserExist } from "./authController";
import { CartDetails } from "../service/CartDetails";
import { JwtToken } from "../service/jwt";
import { productCollectionDetails } from "../service/productCollectionDetails";

export async function addProductCollectionController(req: Request, res: Response, next: NextFunction) {
  const addProductCollectionRequest = req.body;
  const addProductCollectionResponse = await new productCollectionDetails().addProductCollection(addProductCollectionRequest);

  res.status(200).send({ status: "Success", addProductCollectionResponse });
}

export async function getProductCollectionController(req: Request, res: Response, next: NextFunction) {
  console.log('inside getProductCollectionController')
  const addProductCollectionRequest = req.body;
  const addProductCollectionResponse = await new productCollectionDetails().getProductCollection(addProductCollectionRequest);

  try {
    let responseData: any = addProductCollectionResponse;
    console.log('responseData', responseData)
    console.log('token.message[0].getProductCollectionResponse', responseData.message[0].getProductCollectionResponse);
    responseData = responseData.message[0].getProductCollectionResponse
    console.log('responseData11', responseData)

    let temp = []
    responseData.forEach((element, index) => {
      element = {
        productId: element.productDetails.productId,
        name: element.productDetails.name,
        price: element.productDetails.price,
        information: element.productDetails.information,
        desc: element.productDetails.desc,
        media: element.productDetails.media,
        discountId: element.productDetails.discountId,
        categoryId: element.productDetails.categoryId,
        status: element.productDetails.status,
        relatedProductsId: element.productDetails.relatedProductsId,
        addonDetails: element.productDetails.addonDetails,
        variation: element.productDetails.variation,
        sellerId: element.productDetails.sellerId,
      }
      console.log('element', element)
      temp.push(element)
    })
    responseData = temp

    res.status(200).send({ status: "Success", data: responseData, message: 'got productCollection details successfully' });
  }
  catch (error) {
    console.log(error);
    res.status(500).send({ status: "Error" });
  }
}
