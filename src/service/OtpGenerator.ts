import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const otpDetails = require("../models/IOtpDetails.model");
const sessionDetails = require("../models/ISessionDetails.model");

export class OtpGenerator {
  async generateOtp(req: any) {
    try {
      console.log("inside otpController");
      console.log("req", req);
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();
      let otpDetailsId = uuidv4();
      let isOtpVerified = false;
      // generate otp
      if (!req.otp) {
        let generateOtpData = {};

        generateOtpData = {
          ...generateOtpData,
          otpDetailsId: otpDetailsId,
          userId: req.userId,
          createdAt: "",
          createdBy: req.userId,
          updatedAt: "",
          updatedBy: "",
          otp: "",
          type: "login",
          expiry: "5",
          isConsumed: false,
        };
        const generateOtpResponse = await this.generateOtpInTable(
          generateOtpData
        );
        console.log("generateOtpResponse", generateOtpResponse);
        if (!generateOtpResponse) {
          console.log("Something went wrong in generateOtpResponse");
          return false;
        }
        responseMessage = {
          ...responseMessage,
          generateOtpResponse,
        };
      }

      // verify Otp
      if (req.otp) {
        let verifyOtpData = {};

        verifyOtpData = {
          ...verifyOtpData,
          otp: req.otp,
          otpDetailsId: req.otpDetailsId,
          // phoneNumber: req.phoneNumber,
          // userId: req.userId,
          // createdAt: '',
          // createdBy: req.userId,
          // updatedAt: '',
          // updatedBy: '',
          // otp: '',
          // type: 'login',
          // expiry: '5',
          // isConsumed: false,
        };
        const verifyOtpResponse = await this.verifyOtp(verifyOtpData, "otpDetailsId");
        console.log("verifyOtpResponse", verifyOtpResponse);
        if (!verifyOtpResponse) {
          console.log("Something went wrong in verifyOtpResponse");
          return false;
        }

        if (req.otp === verifyOtpResponse.otp && !verifyOtpResponse.isConsumed) {
          isOtpVerified = true;
          console.log("isOtpVerified", isOtpVerified);
          let isConsumed = true;

          console.log("verifyOtpResponse._id", verifyOtpResponse._id);

          const updateOtpDetailsResponse = await this.updateOtpDetails(verifyOtpResponse._id, isConsumed);
          console.log("updateOtpDetailsResponse", updateOtpDetailsResponse);
          if (!updateOtpDetailsResponse) {
            console.log("Something went wrong in updateOtpDetailsResponse");
            return false;
          }
          responseMessage = {
            ...responseMessage,
            updateOtpDetailsResponse,
          };
        }
        responseMessage = {
          ...responseMessage,
          isOtpVerified,
        };
      }

      message.push(responseMessage);

      return {
        date: null,
        statusCode: 200,
        message
      };
      // res.status(200).send({ status: 'Success' })
      // return true;
    } catch (error) {
      console.log(error);
      return {
        date: null,
        statusCode: 500,
        message: "Error",
      };
      // res.status(400).send({ status: 'Error' })
      // return false
    }
  }

  async generateOtpInTable(data: any) {
    console.log("inside generateOtp");
    console.log("data", data);
    const currentTimestamp = moment().format();

    let generateOtpData = {};

    generateOtpData = {
      ...generateOtpData,
      otpDetailsId: data.otpDetailsId,
      userId: data.userId,
      createdAt: currentTimestamp,
      createdBy: data.createdBy,
      updatedAt: data.updatedAt,
      updatedBy: data.updatedBy,
      otp: "125467", // needs to be generated
      type: data.type,
      expiry: moment(currentTimestamp).add(data.expiry, "minutes"),
      isConsumed: data.isConsumed,
    };

    // generate otp
    const newPost = new otpDetails(generateOtpData);
    try {
      const generateOtpResponse = await newPost.save();
      console.log("generateOtpResponse", generateOtpResponse);
      console.log("otp generated!");

      return generateOtpResponse;
    } catch (error) {
      console.log("otp not generated!");
      console.log(error);
      return false;
    }
  }

  verifyOtp = async (data, key: string = "otpDetailsId") => {
    console.log("inside verifyOtp");

    // const checkUserExistResponse = await checkUserExist(data.phoneNumber, "phoneNumber");
    // console.log("checkUserExistResponse.userId", checkUserExistResponse.userId);
    // if (!checkUserExistResponse.userId) {
    //   console.log("Something went wrong in checkUserExistResponse.userId");
    //   return false;
    // }

    const verifyOtpResponse = await otpDetails.findOne({ [key]: data.otpDetailsId, });

    console.log("verifyOtpResponse", verifyOtpResponse);
    return verifyOtpResponse;
  };

  updateOtpDetails = async (otpDetailsId, isConsumed) => {
    try {
      console.log("inside updateOtpDetails");
      const data = { isConsumed: isConsumed };
      const updateOtpDetailsResponse = await otpDetails.findByIdAndUpdate(
        otpDetailsId,
        data
      );
      console.log("updateOtpDetails updated");
      return updateOtpDetailsResponse;
    } catch (err) {
      return false;
    }
  };
}
