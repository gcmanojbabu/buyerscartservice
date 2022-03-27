import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const imageDetails = require("../models/IImageDetails.model");
const feedbackDetails = require("../models/IFeedbackDetails.model");
const multer = require("multer");

export class HandleImage {
  async addImage(data: any) {
    try {
      console.log("inside addImage");
      console.log("data", data);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();
      let feedbackId = uuidv4();

      // // add feedback
      // let addFeedbackData = {};

      // addFeedbackData = {
      //   ...addFeedbackData,
      //   feedbackId: feedbackId,
      //   userId: data.userId,
      //   productId: data.productId,
      //   status: 'CREATED',
      //   message: data.message,
      //   rating: data.rating,
      //   feedbackFrom: data.feedbackFrom,
      //   media: data.media,
      //   createdAt: currentTimestamp,
      //   createdBy: data.userId,
      //   updatedAt: '',
      //   updatedBy: '',
      // };
      // const addFeedbackResponse = await this.addFeedbackInDB(addFeedbackData);
      // console.log("addFeedbackResponse", addFeedbackResponse);
      // if (!addFeedbackResponse) {
      //   console.log("Something went wrong in addFeedbackResponse");
      //   return false;
      // }
      // responseMessage = {
      //   ...responseMessage,
      //   addFeedbackResponse,
      // };

      message.push(responseMessage);

      return { message };
    } catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }

}
