import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const sessionDetails = require("../models/ISessionDetails.model");
const feedbackDetails = require("../models/IFeedbackDetails.model");

export class Feedback {
  async addFeedback(data: any) {
    try {
      console.log("inside addFeedback");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();
      let feedbackId = uuidv4();

      // add feedback
      let addFeedbackData = {};

      addFeedbackData = {
        ...addFeedbackData,
        feedbackId: feedbackId,
        userId: data.userId,
        productId: data.productId,
        status: 'CREATED',
        message: data.message,
        rating: data.rating,
        feedbackFrom: data.feedbackFrom,
        media: data.media,
        createdAt: currentTimestamp,
        createdBy: data.userId,
        updatedAt: '',
        updatedBy: '',
      };
      const addFeedbackResponse = await this.addFeedbackInDB(addFeedbackData);
      console.log("addFeedbackResponse", addFeedbackResponse);
      if (!addFeedbackResponse) {
        console.log("Something went wrong in addFeedbackResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        addFeedbackResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

  async getFeedbacks(data: any) {
    try {
      console.log("inside getFeedbacks");
      console.log("data", data);
      let message = [];
      let responseMessage = {};

      // get multiple Feedbacks
      let getFeedbacksData = {};

      getFeedbacksData = {
        ...getFeedbacksData,
        productId: data.productId,
      };
      const getFeedbacksResponse = await this.getFeedbacksFromDB(getFeedbacksData, 'productId');
      console.log("getFeedbacksResponse", getFeedbacksResponse);
      if (!getFeedbacksResponse) {
        console.log("Something went wrong in getFeedbacksResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        getFeedbacksResponse,
      };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }


  async addFeedbackInDB(data: any) {
    console.log("inside addFeedbackInDB");
    console.log("data", data);

    // add feedback in DB
    const newPost = new feedbackDetails(data);
    try {
      const addFeedbackResponse = await newPost.save();
      console.log("addFeedbackResponse", addFeedbackResponse);
      console.log("Feedback added!");

      return addFeedbackResponse;
    } catch (error) {
      console.log("feedback not added!");
      console.log(error);
      return false;
    }
  }

  // async getFeedbacksFromDB(data, key: string = "productId") {
  //   console.log("inside getFeedbacksFromDB");
  //   console.log("data", data);
  //   const currentTimestamp = moment().format();

  //   // add product in DB
  //   try {
  //     let productsIds = []
  //     data.productIds.forEach(element => {
  //       productsIds.push(element.productId)
  //     })
  //     console.log('productsIds', productsIds)

  //     const getProductsFromDBResponse = await feedbackDetails.find({
  //       [key]: {
  //         "$in": productsIds
  //       }
  //     });
  //     console.log("getProductsFromDBResponse", getProductsFromDBResponse);
  //     console.log("Got products details!");

  //     return getProductsFromDBResponse;
  //   } catch (error) {
  //     console.log("Unable to got products details!");
  //     console.log(error);
  //     return false;
  //   }
  // }

  async getFeedbacksFromDB(data, key: string = "productId") {
    console.log("inside getFeedbacksFromDB");
    console.log("data", data);

    // get feedbacks from DB
    try {
      const getFeedbacksFromDBResponse = await feedbackDetails.find({ [key]: data.productId });
      console.log("getFeedbacksFromDBResponse", getFeedbacksFromDBResponse);
      console.log("Got product details!");

      return getFeedbacksFromDBResponse;
    } catch (error) {
      console.log("Unable to got feedbaack details!");
      console.log(error);
      return false;
    }
  }

}
