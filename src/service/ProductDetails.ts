import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const productDetails = require("../models/IProductDetails.model");
const sessionDetails = require("../models/ISessionDetails.model");

export class ProductDetails {
  async addProduct(data: any) {
    try {
      console.log("inside addProduct");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();
      let productId = uuidv4();

      // add product
      let addProductData = {};

      addProductData = {
        ...addProductData,
        productId: productId,
        name: data.name,
        price: data.price,
        desc: data.desc,
        information: data.information,
        media: data.media,
        discountId: data.discountId,
        categoryId: data.categoryId,
        status: data.status,
        relatedProductsId: data.relatedProductsId,
        addonDetails: data.addonDetails,
        variation: data.variation,
        sellerId: data.sellerId,
        createdAt: currentTimestamp,
        createdBy: data.userId,
        updatedAt: '',
        updatedBy: '',
      };
      const addProductResponse = await this.addProductInDB(
        addProductData
      );
      console.log("addProductResponse", addProductResponse);
      if (!addProductResponse) {
        console.log("Something went wrong in addProductResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        addProductResponse,
      };

      message.push(responseMessage);

      return {
        date: null,
        statusCode: 200,
        message
      };
    } catch (error) {
      console.log(error);
      return {
        date: null,
        statusCode: 500,
        message: "Error",
      };
    }
  }

  async getProduct(data: any) {
    try {
      console.log("inside getProduct");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();

      // get product

      message.push(responseMessage);

      return {
        date: null,
        statusCode: 200,
        message
      };
    } catch (error) {
      console.log(error);
      return {
        date: null,
        statusCode: 500,
        message: "Error",
      };
    }
  }


  async addProductInDB(data: any) {
    console.log("inside addProductInDB");
    console.log("data", data);
    const currentTimestamp = moment().format();

    // add product in DB
    const newPost = new productDetails(data);
    try {
      const addProductResponse = await newPost.save();
      console.log("addProductResponse", addProductResponse);
      console.log("product added!");

      return addProductResponse;
    } catch (error) {
      console.log("product not added!");
      console.log(error);
      return false;
    }
  }

}