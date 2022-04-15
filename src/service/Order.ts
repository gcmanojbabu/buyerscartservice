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
      let misc = 0
      let subtotal = 0
      let total = 0
      let temp = 0
      await getCartResponse.map((element, index) => {
        // console.log('element', element)
        subtotal = subtotal + (element.price * Number(element.quantity))
      })
      total = subtotal + deliveryFee

      let amount = {
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        misc: misc,
        total: total,
      }

      // Tracking needs to update later
      let tracking = {
        trackingId: '',
        trackingUrl: '',
      }

      // get paymentId
      let paymentId = 'NA'

      // add order
      let addOrderData = {};

      addOrderData = {
        ...addOrderData,
        orderId: orderId,
        userId: data.userId,
        amount: amount,
        tracking: tracking,
        paymentId: paymentId,
        status: 'ORDERED',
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
      await getCartResponse.map(async (element, index) => {
        console.log('element, index', element, index)
        const addOrderItemsRequest = {
          orderId: orderId,
          userId: data.userId,
          cartDetails: element,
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

      })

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

      addOrderItemsData = {
        orderItemId: orderItemId,
        orderId: data.orderId,
        userId: data.userId,
        productId: data.cartDetails.productId,
        quantity: data.cartDetails.quantity,
        productPrice: data.cartDetails.price,
        status: 'CREATED',
        createdAt: currentTimestamp,
        createdBy: data.userId,
        updatedAt: '',
        updatedBy: '',
      }
      console.log('addOrderItemsData', addOrderItemsData)
      addOrderItemsResponses = await this.addOrderItemsInDB(addOrderItemsData);
      console.log("addOrderItemsResponses", addOrderItemsResponses);
      if (!addOrderItemsResponses) {
        console.log("Something went wrong in addOrderItemsResponses");
        return false;
      }
      // })

      return addOrderItemsResponses;
    } catch (error) {
      console.log(error);
      return false;
    }
  }


  async getOrders(data: any) {
    try {
      console.log("inside getOrders");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      let temp = []

      // get orders
      let getOrdersData = {};

      getOrdersData = {
        ...getOrdersData,
        userId: data.userId,
      };
      let getOrdersResponse = await this.getOrdersFromDB(getOrdersData, 'userId');
      console.log("getOrdersResponse", getOrdersResponse);
      if (!getOrdersResponse) {
        console.log("Something went wrong in getOrdersResponse");
        return false;
      }

      // // get orderItems
      // for (let index = 0; index < getOrdersResponse.length; index++) {
      //   const element = getOrdersResponse[index];
      //   console.log('element', element)
      //   const getOrderItems = {
      //     orderId: element.orderId
      //   }
      //   const getOrderItemsResponse: any = await this.getOrderitemsFromDB(getOrderItems, 'orderId');
      //   console.log("getOrderItemsResponse--------", getOrderItemsResponse);
      //   if (!getOrderItemsResponse) {
      //     console.log("Something went wrong in getOrderItemsResponse");
      //     return false;
      //   }
      //   const temp2 = {
      //     orderDetails: element,
      //     OrderItems: getOrderItemsResponse
      //   }
      //   console.log('temp2', temp2)
      //   temp.push(temp2)
      // }


      // get orderItems  
      for (let index = 0; index < getOrdersResponse.length; index++) {
        const element = getOrdersResponse[index];
        console.log('element', element)
        const getOrderItems = {
          orderId: element.orderId
        }
        const getOrderItemsResponse: any = await this.getOrderitemsFromDB(getOrderItems, 'orderId');
        console.log("getOrderItemsResponse", getOrderItemsResponse);
        if (!getOrderItemsResponse) {
          console.log("Something went wrong in getOrderItemsResponse");
          return false;
        }

        // get orderProductDetails by productId from getOrderItemsResponse
        const getOrderProductDetails = await this.getProductDetailsForOrder(getOrderItemsResponse)
        console.log('getOrderProductDetails', getOrderProductDetails)

        const temp2 = {
          orderDetails: element,
          OrderItems: getOrderProductDetails
        }
        console.log('temp2', temp2)
        temp.push(temp2)
      }

      getOrdersResponse = temp

      responseMessage = getOrdersResponse

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async getProductDetailsForOrder(data) {
    console.log("inside getProductDetailsForOrder");
    let temp = []
    for (let index = 0; index < data.length; index++) {
      const element = data[index];
      console.log('element.productId', element.productId)
      const getProductByIdResponse = await new ProductDetails().getProductById({
        productId: element.productId
      })
      let getProductByIdResponseTemp: any = getProductByIdResponse
      console.log('getProductByIdResponseTemp.message[0].getProductByIdResponse.name', getProductByIdResponseTemp.message[0].getProductByIdResponse.name)
      let temp2 = {
        orderItemId: element.orderItemId,
        orderId: element.orderId,
        userId: element.userId,
        productId: element.productId,
        quantity: element.quantity,
        productPrice: element.productPrice,
        status: element.status,
        createdAt: element.createdAt,
        updatedAt: element.updatedAt,
        createdBy: element.createdBy,
        updatedBy: element.updatedBy,
        name: getProductByIdResponseTemp.message[0].getProductByIdResponse.name
      }
      temp.push(temp2)
    }
    console.log('first')
    console.log('temp', temp)
    return temp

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

  async getOrdersFromDB(data, key: string = "userId") {
    console.log("inside getOrdersFromDB");
    console.log("data", data);

    // get orders from DB
    try {
      const getOrdersFromDBResponse = await orderDetails.find({ [key]: data.userId });
      console.log("getOrdersFromDBResponse", getOrdersFromDBResponse);
      console.log("Got orders details!");

      return getOrdersFromDBResponse;
    } catch (error) {
      console.log("Unable to got orders details!");
      console.log(error);
      return false;
    }
  }

  async getOrderitemsFromDB(data, key: string = "orderId") {
    console.log("inside getOrderitemsFromDB");
    console.log("data", data);

    // get orderitems from DB
    try {
      const getOrderitemsFromDBResponse = await orderItemDetails.find({ [key]: data.orderId });
      console.log("getOrderitemsFromDBResponse", getOrderitemsFromDBResponse);
      console.log("Got orders details!");

      return getOrderitemsFromDBResponse;
    } catch (error) {
      console.log("Unable to got orders details!");
      console.log(error);
      return false;
    }
  }

}

