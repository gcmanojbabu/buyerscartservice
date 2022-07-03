import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";
import { ProductDetails } from "./ProductDetails";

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
      let temp = []

      // get cart
      let getCartData = {};

      getCartData = {
        ...getCartData,
        userId: data.userId,
      };
      let getCartResponse = await this.getCartFromDB(getCartData, 'userId');
      console.log("getCartResponse", getCartResponse);
      if (!getCartResponse) {
        console.log("Something went wrong in getCartResponse");
        return false;
      }

      //  getCartResponse for each product
      for (let index = 0; index < getCartResponse.length; index++) {
        const element = getCartResponse[index];
        console.log('element1', element)
        const getProductForCart = {
          productId: element.productId
        }

        const getProductForCartResponse: any = await new ProductDetails().getProductById(getProductForCart);
        console.log("getProductForCartResponse", getProductForCartResponse);
        if (!getProductForCartResponse) {
          console.log("Something went wrong in getProductForCartResponse");
          return false;
        }
        const temp2 = {
          element,
          productDetails: getProductForCartResponse.message[0].getProductByIdResponse
        }
        console.log('temp2', temp2)
        temp.push(temp2)
      }
      getCartResponse = temp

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

  async updateCart(data: any) {
    try {
      console.log("inside updateCart");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      let UpdatedQuantity = data.quantity;
      const currentTimestamp = moment().format();

      if (data.quantity < 1) {
        UpdatedQuantity = 1
      }

      // get cart
      let updateCartData = {};

      updateCartData = {
        ...updateCartData,
        cartId: data.cartId,
        quantity: UpdatedQuantity,
        status: 'CREATED',
        updatedAt: currentTimestamp,
        updatedBy: data.userId,
      };
      let updateCartResponse = await this.updateCartInDB(updateCartData);
      console.log("updateCartResponse", updateCartResponse);
      if (!updateCartResponse) {
        console.log("Something went wrong in updateCartResponse");
        return false;
      }

      responseMessage = {
        ...responseMessage,
        updateCartResponse,
      };
      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async deleteCart(data: any) {
    try {
      console.log("inside deleteCart");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();

      // delete cart
      let deleteCartData = {};

      deleteCartData = {
        ...deleteCartData,
        cartId: data.cartId,
      };
      let deleteCartResponse = await this.deleteCartInDB(deleteCartData);
      console.log("deleteCartResponse", deleteCartResponse);
      if (!deleteCartResponse) {
        console.log("Something went wrong in deleteCartResponse");
        return false;
      }

      responseMessage = {
        ...responseMessage,
        deleteCartResponse,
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
      console.log("Got cart details!");

      return getCartFromDBResponse;
    } catch (error) {
      console.log("Unable to got product details!");
      console.log(error);
      return false;
    }
  }

  async updateCartInDB(data: any) {
    console.log("inside updateCartInDB");
    console.log("data", data);

    // update cart in DB
    try {
      const updateCartResponse = await cartDetails.findOneAndUpdate({
        cartId: data.cartId
      }, {
        quantity: data.quantity,
        status: data.status,
        updatedAt: data.status,
        updatedBy: data.userId,
      }, { new: true })
      console.log("updateCartResponse", updateCartResponse);
      console.log("cart updated!");

      return updateCartResponse;
    } catch (error) {
      console.log("cart not updated!");
      console.log(error);
      return false;
    }
  }

  async deleteCartInDB(data, key: string = "cartId") {
    console.log("inside deleteCartInDB");
    console.log("data", data);

    // delete cart in DB
    try {
      const deleteCartInDBResponse = await cartDetails.deleteOne({ [key]: data.cartId });
      console.log("deleteCartInDBResponse", deleteCartInDBResponse);
      console.log("cart deleted!");

      return deleteCartInDBResponse;
    } catch (error) {
      console.log("cart not deleted!");
      console.log(error);
      return false;
    }
  }
} 
