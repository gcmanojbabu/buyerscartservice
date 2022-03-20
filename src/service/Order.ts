import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";
import { CartDetails } from "./CartDetails";
import { ProductDetails } from "./ProductDetails";

const moment = require("moment");
const productDetails = require("../models/IProductDetails.model");
const cartDetails = require("../models/ICartDetails.model");

const sessionDetails = require("../models/ISessionDetails.model");
const orderDetails = require("../models/IOrderDetails.model");
const orderItemDetails = require("../models/IOrderItemDetails.model.ts");

export class Order {
  async addOrder(data: any) {
    try {
      console.log("inside addOrder");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();
      let orderId = uuidv4();

      console.log('getCartRequest')
      const getCartRequest = {
        userId: data.userId
      };

      let getCartResponse: any = await new CartDetails().getCart(getCartRequest);
      try {
        console.log('token.message[0].getCartResponse', getCartResponse.message[0].getCartResponse);
        getCartResponse = getCartResponse.message[0].getCartResponse
        console.log('getCartResponse', getCartResponse)

        let temp = []
        await getCartResponse.map((element, index) => {
          element = {
            cartId: element.element.cartId,
            productId: element.element.productId,
            quantity: element.element.quantity,
            price: element.productDetails.price,
          }
          console.log('element', element)
          temp.push(element)
        })
        getCartResponse = temp
        console.log('getCartResponse', getCartResponse)
      }
      catch (error) {
        console.log(error);
      }

      // calculate amount
      let deliveryFee = 0
      let subtotal = 0
      let total = 0
      let temp = 0
      await getCartResponse.map((element, index) => {
        console.log('element', element)
        subtotal += element.price
      })
      total = subtotal + deliveryFee

      let Amount = {
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: total,
      }

      // get paymentId FIXME: add record in payment table
      let paymentId = 'NA'

      // add order
      let addOrderData = {};

      addOrderData = {
        ...addOrderData,
        orderId: orderId,
        userId: data.userId,
        Amount: Amount,
        paymentId: paymentId,
        status: 'CREATED',
        orderInfo: {
          name: data.name,
          phoneNumber: data.phoneNumber,
          shippingAddress: data.shippingAddress,
          city: data.city,
          zipcode: data.zipcode,
          deliveryType: data.deliveryType,
        },
        createdAt: currentTimestamp,
        createdBy: data.userId,
        updatedAt: '',
        updatedBy: '',
      };
      const addOrderResponse = await this.addOrderInDB(addOrderData);
      console.log("addOrderResponse", addOrderResponse);
      if (!addOrderResponse) {
        console.log("Something went wrong in addOrderResponse");
        return false;
      }

      responseMessage = {
        ...responseMessage,
        addOrderResponse,
      };

      // add all products from cart to orderItems table
      const addOrderItemsRequest = {
        orderId: orderId,
        userId: data.userId,
        getCartResponse,
      };
      const addOrderItemsResponse = await this.addOrderItems(addOrderItemsRequest);
      console.log("addOrderItemsResponse", addOrderItemsResponse);
      if (!addOrderItemsResponse) {
        console.log("Something went wrong in addOrderItemsResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        addOrderItemsResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async addOrderItems(data: any) {
    console.log("inside addOrderItems");
    console.log("data", data);

    try {
      // add Orderitems
      let addOrderItemsResponses: any = ''
      let addOrderItemsData = {};
      const currentTimestamp = moment().format();
      let orderItemId = uuidv4();

      await data.getCartResponse.map(async (element, index) => {
        const addOrderItemsData = {
          orderItemId: orderItemId,
          orderId: data.orderId,
          userId: data.userId,
          productId: element.productId,
          quantity: element.quantity,
          productPrice: element.price,
          status: 'CREATED',
          createdAt: currentTimestamp,
          createdBy: data.userId,
          updatedAt: '',
          updatedBy: '',
        }
        console.log('addOrderItemsData', addOrderItemsData)
        addOrderItemsResponses = await this.addOrderItemsInDB(addOrderItemsData);
        console.log("addOrderItemsResponses ---", addOrderItemsResponses);
        let sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
        // await this.sleep(1000); // FIXME: await issue addOrderItemsResponses is empty
        // if (!addOrderItemsResponses) {
        //   console.log("addOrderItemsResponses ---", addOrderItemsResponses);
        //   console.log("Something went wrong in addOrderItemsResponses");
        //   return false;
        // }
      })

      return addOrderItemsResponses;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  async addOrderInDB(data: any) {
    console.log("inside addOrderInDB");
    console.log("data", data);

    // add order in DB
    const newPost = new orderDetails(data);
    try {
      const addorderResponse = await newPost.save();
      console.log("addorderResponse", addorderResponse);
      console.log("order added!");

      return addorderResponse;
    } catch (error) {
      console.log("order not added!");
      console.log(error);
      return false;
    }
  }

  async addOrderItemsInDB(data: any) {
    console.log("inside addOrderItemsInDB");
    console.log("data", data);

    // add order in DB
    const newPost = new orderItemDetails(data);
    try {
      const addorderResponse = await newPost.save();
      console.log("addorderResponse", addorderResponse);
      console.log("orderItems added!");

      return addorderResponse;
    } catch (error) {
      console.log("orderItems not added!");
      console.log(error);
      return false;
    }
  }

}

