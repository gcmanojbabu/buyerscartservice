import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const otpDetails = require("../models/IOtpDetails.model");
const sessionDetails = require("../models/ISessionDetails.model");

export class ProductDetails {
  async addProduct(req: any) {
    try {
      console.log("inside addProduct");
      console.log("req", req);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();

      // add product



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

  async getProduct(req: any) {
    try {
      console.log("inside getProduct");
      console.log("req", req);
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
}