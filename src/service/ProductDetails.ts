import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";
import { IConfig } from './../models/IConfig.model';

const config: IConfig = require('./../../config/keys').config;
console.log('config', config)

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

      // set productId fro variation
      let variation = data.variation
      // Object.keys(variation).map((element: any) => {
      //   variation[element].map((element2: any) => {
      //     element2.productId = uuidv4()
      //   })
      // })
      console.log('variation', variation)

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
      };
      const getProductByIdResponse = await this.getProductByIdFromDB(getProductByIdData, 'productId');
      console.log("getProductByIdResponse", getProductByIdResponse);
      if (!getProductByIdResponse) {
        console.log("Something went wrong in getProductByIdResponse");
        return false;
      }

      if (getProductByIdResponse.media) {
        let getProductByIdResponseTemp = []

        getProductByIdResponse.media.forEach(element => {
          element.path = config.baseUrl + '/static/' + element.path
          getProductByIdResponseTemp.push(element)
        })
        getProductByIdResponse.media = getProductByIdResponseTemp
      }

      responseMessage = {
        ...responseMessage,
        getProductByIdResponse,
      };
      console.log("responseMessage", responseMessage);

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

      if (getProductsResponse.media) {
        let getProductsResponseTemp = []
        getProductsResponse.media.forEach(element => {
          console.log('config.baseUrl', config.baseUrl)
          element.path = config.baseUrl + '/static/' + element.path
          getProductsResponseTemp.push(element)
        })
        getProductsResponse.media = getProductsResponseTemp
      }
      console.log('getProductsResponse', getProductsResponse)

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

      getProductsBySearchResponse.forEach(element => {
        if (element.media) {
          let getProductsBySearchResponseTemp = []
          element.media.forEach(element => {
            element.path = config.baseUrl + '/static/' + element.path
            getProductsBySearchResponseTemp.push(element)
          })
          element.media = getProductsBySearchResponseTemp
        }
      })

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

    const productExistDetails = await productDetails.findOne({ productId: data.productId })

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

      // const getProductsFromDBResponse = await productDetails.find({ "name": { $regex: data.searchTerm } });
      const getProductsFromDBResponse = await productDetails.find(
        { $or: [{ name: { $regex: data.searchTerm, $options: 'i' } }, { desc: { $regex: data.searchTerm, $options: 'i' } }] }
      );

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
