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

    let responseData: any = addOrderResponse;
    if (responseData.message[0].addOrderResponse.orderId) {
        responseData = true
    }
    else {
        responseData = false
    }

    res.status(200).send({ status: "Success", data: responseData, message: 'order added successfully' });

}

export async function getOrdersController(req: Request, res: Response, next: NextFunction) {
    console.log('inside getOrdersController')
    const getOrdersRequest = req.body;

    const getOrdersResponse = await new Order().getOrders(getOrdersRequest);

    try {
        let responseData: any = getOrdersResponse;

        console.log('token.message[0]', responseData.message[0]);
        responseData = responseData.message[0]

        let temp = []
        await responseData.forEach(async (element, index) => {
            let orderTemp = {}
            let OrderItems = []
            const orderDetails = {
                orderId: element.orderDetails.orderId,
                userId: element.orderDetails.userId,
                tracking: element.orderDetails.tracking,
                amount: element.orderDetails.amount,
                status: element.orderDetails.status,
                orderInfo: element.orderDetails.orderInfo,
                createdAt: element.orderDetails.createdAt,
                updatedAt: element.orderDetails.updatedAt,
            }
            await element.OrderItems.forEach((element, index) => {
                let OrderItemsTemp = {
                    orderItemId: element.orderItemId,
                    orderId: element.orderId,
                    userId: element.userId,
                    productId: element.productId,
                    quantity: element.quantity,
                    name: element.name,
                    productPrice: element.productPrice,
                    media: element.media,
                    status: element.status,
                }
                OrderItems.push(OrderItemsTemp)
            })
            orderTemp = {
                orderDetails,
                OrderItems
            }
            console.log('orderTemp', orderTemp)
            temp.push(orderTemp)
        })
        responseData = temp
        console.log('responseData', responseData)

        res.status(200).send({ status: "Success", data: responseData, message: 'got orders details successfully' });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ status: "Error" });
    }
}
