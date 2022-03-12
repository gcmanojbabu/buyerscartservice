import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const productDetails = require("../models/IProductDetails.model");
const cartDetails = require("../models/ICartDetails.model");

const sessionDetails = require("../models/ISessionDetails.model");

export class CartDetails {
  async addCart(data: any) {
    try {
      console.log("inside addCart");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();
      let cartId = uuidv4();

      // add product to cart
      let addCartData = {};

      addCartData = {
        ...addCartData,
        cartId: cartId,
        userId: data.userId,
        productId: data.productId,
        quantity: data.quantity,
        status: 'CREATED',
        createdAt: currentTimestamp,
        createdBy: data.userId,
        updatedAt: '',
        updatedBy: '',
      };
      const addCartResponse = await this.addCartInDB(addCartData);
      console.log("addCartResponse", addCartResponse);
      if (!addCartResponse) {
        console.log("Something went wrong in addCartResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        addCartResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async getCart(data: any) {
    try {
      console.log("inside getCart");
      console.log("data", data);
      let message = [];
      let responseMessage = {};

      // get cart
      let getCartData = {};

      getCartData = {
        ...getCartData,
        userId: data.userId,
      };
      const getCartResponse = await this.getCartFromDB(getCartData, 'userId');
      console.log("getCartResponse", getCartResponse);
      if (!getCartResponse) {
        console.log("Something went wrong in getCartResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        getCartResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async addCartInDB(data: any) {
    console.log("inside addCartInDB");
    console.log("data", data);
    const currentTimestamp = moment().format();

    // add cart in DB
    const newPost = new cartDetails(data);
    try {
      const addCartResponse = await newPost.save();
      console.log("addCartResponse", addCartResponse);
      console.log("cart added!");

      return addCartResponse;
    } catch (error) {
      console.log("cart not added!");
      console.log(error);
      return false;
    }
  }

  async getCartFromDB(data, key: string = "userId") {
    console.log("inside getCartFromDB");
    console.log("data", data);

    // get cart from DB
    try {
      const getCartFromDBResponse = await cartDetails.find({ [key]: data.userId });
      console.log("getCartFromDBResponse", getCartFromDBResponse);
      console.log("Got product details!");

      return getCartFromDBResponse;
    } catch (error) {
      console.log("Unable to got product details!");
      console.log(error);
      return false;
    }
  }

}
