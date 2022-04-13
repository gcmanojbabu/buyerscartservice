import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";
import { ProductDetails } from "./ProductDetails";

const moment = require("moment");
const productDetails = require("../models/IProductDetails.model");
const productCollection = require("../models/IProductCollectionDetails.model");

const sessionDetails = require("../models/ISessionDetails.model");

export class productCollectionDetails {
  async addProductCollection(data: any) {
    try {
      console.log("inside addProductCollection");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();
      let productCollectionId = uuidv4();

      // add productIds to ProductCollection
      let addProductCollectionData = {};

      addProductCollectionData = {
        ...addProductCollectionData,
        productCollectionId: productCollectionId,
        productCollectionName: data.productCollectionName,
        productCollectionList: data.productCollectionList,
        status: 'CREATED',
        createdAt: currentTimestamp,
        createdBy: data.userId,
        updatedAt: '',
        updatedBy: '',
      };

      const addProductCollectionResponse = await this.addProductCollectionInDB(addProductCollectionData);
      console.log("addProductCollectionResponse", addProductCollectionResponse);
      if (!addProductCollectionResponse) {
        console.log("Something went wrong in addProductCollectionInDB");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        addProductCollectionResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async getProductCollection(data: any) {
    try {
      console.log("inside getProductCollection");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      let temp = []

      // get productIds from ProductCollection
      let getProductCollectionData = {};

      getProductCollectionData = {
        ...getProductCollectionData,
        productCollectionName: data.productCollectionName,
      };
      let getProductCollectionResponse = await this.getProductCollectionFromDB(getProductCollectionData, 'productCollectionName');
      console.log("getProductCollectionResponse", getProductCollectionResponse);
      if (!getProductCollectionResponse) {
        console.log("Something went wrong in getProductCollectionResponse");
        return false;
      }

      for (let index = 0; index < getProductCollectionResponse[0].productCollectionList.length; index++) {
        const element = getProductCollectionResponse[0].productCollectionList[index];
        console.log('element1', element)
        const getProductForCollection = {
          productId: element.productId
        }

        const getProductForCollectionResponse: any = await new ProductDetails().getProductById(getProductForCollection);
        console.log("getProductForCollectionResponse", getProductForCollectionResponse);
        if (!getProductForCollectionResponse) {
          console.log("Something went wrong in getProductForCollectionResponse");
          return false;
        }
        const temp2 = {
          element,
          productDetails: getProductForCollectionResponse.message[0].getProductByIdResponse
        }
        console.log('temp2', temp2)
        temp.push(temp2)
      }
      getProductCollectionResponse = temp

      responseMessage = {
        ...responseMessage,
        getProductCollectionResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async addProductCollectionInDB(data: any) {
    console.log("inside addProductCollectionInDB");
    console.log("data", data);

    // add productIds to ProductCollection in DB
    const newPost = new productCollection(data);
    try {
      const addProductCollectionResponse = await newPost.save();
      console.log("addProductCollectionResponse", addProductCollectionResponse);
      console.log("productCollection added!");

      return addProductCollectionResponse;
    } catch (error) {
      console.log("productCollection not added!");
      console.log(error);
      return false;
    }
  }

  async getProductCollectionFromDB(data, key: string = "productCollectionName") {
    console.log("inside getCartFromDB");
    console.log("data", data);

    // get cart from DB
    try {
      const productCollectionNameFromDBResponse = await productCollection.find({ [key]: data.productCollectionName });
      console.log("productCollectionNameFromDBResponse", productCollectionNameFromDBResponse);
      console.log("Got productCollection details!");

      return productCollectionNameFromDBResponse;
    } catch (error) {
      console.log("Unable to got productCollection details!");
      console.log(error);
      return false;
    }
  }

} 
