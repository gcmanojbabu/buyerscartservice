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
        status: "CREATED",
        relatedProductsId: data.relatedProductsId,
        addonDetails: data.addonDetails,
        variation: data.variation,
        sellerId: data.sellerId,
        createdAt: currentTimestamp,
        createdBy: data.userId,
        updatedAt: '',
        updatedBy: '',
      };
      const addProductResponse = await this.addProductInDB(addProductData);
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

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async getProductById(data: any) {
    try {
      console.log("inside getProductById");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();

      // get product
      let getProductByIdData = {};

      getProductByIdData = {
        ...getProductByIdData,
        productId: data.productId,
        // name: data.name,
        // price: data.price,
        // desc: data.desc,
        // information: data.information,
        // media: data.media,
        // discountId: data.discountId,
        // categoryId: data.categoryId,
        // status: "CREATED",
        // relatedProductsId: data.relatedProductsId,
        // addonDetails: data.addonDetails,
        // variation: data.variation,
        // sellerId: data.sellerId,
        // createdAt: currentTimestamp,
        // createdBy: data.userId,
        // updatedAt: '',
        // updatedBy: '',
      };
      const getProductByIdResponse = await this.getProductByIdFromDB(getProductByIdData, 'productId');
      console.log("getProductByIdResponse", getProductByIdResponse);
      if (!getProductByIdResponse) {
        console.log("Something went wrong in getProductByIdResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        getProductByIdResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async getProducts(data: any) {
    try {
      console.log("inside getProducts");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();

      // get multiple getProducts
      let getProductsData = {};

      getProductsData = {
        ...getProductsData,
        productIds: data.productIds,
      };
      const getProductsResponse = await this.getProductsFromDB(getProductsData, 'productId');
      console.log("getProductsResponse", getProductsResponse);
      if (!getProductsResponse) {
        console.log("Something went wrong in getProductsResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        getProductsResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async getProductsBySearch(data: any) {
    try {
      console.log("inside getProductsBySearch");
      console.log("data", data);
      let message = [];
      let responseMessage = {};

      // get multiple products by search term
      let getProductsData = {};

      getProductsData = {
        ...getProductsData,
        searchTerm: data.searchTerm,
      };
      const getProductsBySearchResponse = await this.getProductsBySearchFromDB(getProductsData);
      console.log("getProductsBySearchResponse", getProductsBySearchResponse);
      if (!getProductsBySearchResponse) {
        console.log("Something went wrong in getProductsBySearchResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        getProductsBySearchResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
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

  async getProductByIdFromDB(data, key: string = "productId") {
    console.log("inside getProductByIdFromDB");
    console.log("data", data);
    const currentTimestamp = moment().format();

    // add product in DB
    try {
      const getProductByIdFromDBResponse = await productDetails.findOne({ [key]: data.productId });
      console.log("getProductByIdFromDBResponse", getProductByIdFromDBResponse);
      console.log("Got product details!");

      return getProductByIdFromDBResponse;
    } catch (error) {
      console.log("Unable to got product details!");
      console.log(error);
      return false;
    }
  }

  async getProductsFromDB(data, key: string = "productId") {
    console.log("inside getProductsFromDB");
    console.log("data", data);
    const currentTimestamp = moment().format();

    // get products from DB
    try {
      let productsIds = []
      data.productIds.forEach(element => {
        productsIds.push(element.productId)
      })
      console.log('productsIds', productsIds)

      const getProductsFromDBResponse = await productDetails.find({
        [key]: {
          "$in": productsIds
        }
      });
      console.log("getProductsFromDBResponse", getProductsFromDBResponse);
      console.log("Got products details!");

      return getProductsFromDBResponse;
    } catch (error) {
      console.log("Unable to got products details!");
      console.log(error);
      return false;
    }
  }

  async getProductsBySearchFromDB(data) {
    console.log("inside getProductsBySearchFromDB");
    console.log("data", data);

    // get products from DB
    try {

      const getProductsFromDBResponse = await productDetails.find({
        tags: {
          "$in": data.searchTerm //FIXME:  needs to search
        }
      });
      console.log("getProductsFromDBResponse", getProductsFromDBResponse);
      console.log("Got products details!");

      return getProductsFromDBResponse;
    } catch (error) {
      console.log("Unable to got products details!");
      console.log(error);
      return false;
    }
  }
}
