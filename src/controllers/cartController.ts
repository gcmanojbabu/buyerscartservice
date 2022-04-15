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
import { CartDetails } from "../service/CartDetails";
import { JwtToken } from "../service/jwt";

export async function addCartController(req: Request, res: Response, next: NextFunction) {
  const addCartRequest = req.body;
  const addCartResponse = await new CartDetails().addCart(addCartRequest);
  let responseData = addCartResponse

  res.status(200).send({ status: "Success", data: responseData, message: 'add cart details successfully' });
}

export async function getCartController(req: Request, res: Response, next: NextFunction) {
  console.log('inside getCartController')
  const getCartRequest = req.body;

  const getCartResponse = await new CartDetails().getCart(getCartRequest);

  try {
    let responseData: any = getCartResponse;

    console.log('token.message[0].getCartResponse', responseData.message[0].getCartResponse);
    responseData = responseData.message[0].getCartResponse
    console.log('responseData', responseData)

    let temp = []
    await responseData.forEach((element, index) => {
      element = {
        cartId: element.element.cartId,
        userId: element.element.userId,
        productId: element.element.productId,
        quantity: element.element.quantity,
        name: element.productDetails.name,
        price: element.productDetails.price,
        media: element.productDetails.media,
        discountId: element.productDetails.discountId,
        categoryId: element.productDetails.categoryId,
        status: element.productDetails.status,
        variation: element.productDetails.variation,
      }
      console.log('element', element)
      temp.push(element)
    })
    responseData = temp

    res.status(200).send({ status: "Success", data: responseData, message: 'got cart details successfully' });
  }
  catch (error) {
    console.log(error);
    res.status(500).send({ status: "Error" });
  }
}

export async function updateCartController(req: Request, res: Response, next: NextFunction) {
  console.log('inside updateCartController')
  const updateCartRequest = req.body;

  const updateCartResponse = await new CartDetails().updateCart(updateCartRequest);

  try {
    let responseData: any = updateCartResponse;

    console.log('token.message[0].updateCartResponse', responseData.message[0].updateCartResponse);
    responseData = responseData.message[0].updateCartResponse
    console.log('responseData', responseData)

    responseData = {
      cartId: responseData.cartId,
      userId: responseData.userId,
      productId: responseData.productId,
      quantity: responseData.quantity,
      status: responseData.status,
    }

    res.status(200).send({ status: "Success", data: responseData, message: 'updated cart details successfully' });
  }
  catch (error) {
    console.log(error);
    res.status(500).send({ status: "Error" });
  }
}

export async function deleteCartController(req: Request, res: Response, next: NextFunction) {
  const deleteCartRequest = req.body;
  const deleteCartResponse = await new CartDetails().deleteCart(deleteCartRequest);

  res.status(200).send({ status: "Success", deleteCartResponse });
}