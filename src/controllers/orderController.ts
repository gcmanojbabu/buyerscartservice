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
import { Order } from "../service/Order";
import { JwtToken } from "../service/jwt";

export async function addOrderController(req: Request, res: Response, next: NextFunction) {
    console.log('inside addOrderController')
    const addOrderRequest = req.body;
    const addOrderResponse = await new Order().addOrder(addOrderRequest);

    res.status(200).send({ status: "Success", addOrderResponse });
}

// export async function getProductByIdController(req: Request, res: Response, next: NextFunction) {
//     console.log('inside getProductByIdController')
//     console.log('req.params.productId', req.params.productId)
//     const getProductByIdRequest = {
//         productId: req.params.productId
//     }

//     const getProductByIdResponse = await new ProductDetails().getProductById(getProductByIdRequest);

//     try {
//         let responseData: any = getProductByIdResponse;

//         console.log('token.message[0].getProductByIdResponse', responseData.message[0].getProductByIdResponse);
//         responseData = responseData.message[0].getProductByIdResponse

//         responseData = {
//             productId: responseData.productId,
//             name: responseData.name,
//             price: responseData.price,
//             information: responseData.information,
//             desc: responseData.desc,
//             media: responseData.media,
//             discountId: responseData.discountId,
//             categoryId: responseData.categoryId,
//             status: responseData.status,
//             relatedProductsId: responseData.relatedProductsId,
//             addonDetails: responseData.addonDetails,
//             variation: responseData.variation,
//             sellerId: responseData.sellerId,
//         }

//         res.status(200).send({ status: "Success", data: responseData, message: 'got product details successfully' });
//     }
//     catch (error) {
//         console.log(error);
//         res.status(500).send({ status: "Error" });
//     }
// }

// export async function getProductsController(req: Request, res: Response, next: NextFunction) {
//     console.log('inside getProductsController')
//     const getProductsRequest = req.body;
//     const getProductsResponse = await new ProductDetails().getProducts(getProductsRequest);

//     res.status(200).send({ status: "Success", getProductsResponse });
// }

// export async function getProductsBySearchController(req: Request, res: Response, next: NextFunction) {
//     console.log('inside getProductsBySearchController')
//     const getProductsBySearchRequest = req.body;
//     const getProductsBySearchResponse = await new ProductDetails().getProductsBySearch(getProductsBySearchRequest);
//     try {
//         let responseData: any = getProductsBySearchResponse;
//         console.log('responseData', responseData)

//         console.log('token.message[0].getProductsBySearchResponse', responseData.message[0].getProductsBySearchResponse);
//         responseData = responseData.message[0].getProductsBySearchResponse
//         console.log('responseData2', responseData)

//         let temp = []
//         responseData.forEach((element, index) => {
//             element = {
//                 productId: element.productId,
//                 name: element.name,
//                 price: element.price,
//                 information: element.information,
//                 desc: element.desc,
//                 media: element.media,
//                 discountId: element.discountId,
//                 categoryId: element.categoryId,
//                 status: element.status,
//                 relatedProductsId: element.relatedProductsId,
//                 addonDetails: element.addonDetails,
//                 variation: element.variation,
//                 sellerId: element.sellerId,
//             }
//             console.log('element', element)
//             temp.push(element)
//         })
//         responseData = temp

//         res.status(200).send({ status: "Success", data: responseData, message: 'got product details successfully' });
//     } catch (error) {
//         console.log(error);
//         res.status(500).send({ status: "Error" });
//     }
// }
