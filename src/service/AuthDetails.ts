import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const otpDetails = require("../models/IOtpDetails.model");
const sessionDetails = require("../models/ISessionDetails.model");
const createUserController = require("../controllers/createUserController");

export class Auth {
  async logout(req: any) {
    try {
      const logoutResponse = await sessionDetails.findOneAndUpdate({
        sessionDetailsId: req.sessionDetailsId
      }, {
        isLoggedOut: true
      })
      console.log("logoutResponse", logoutResponse);

      return {
        date: null,
        status: 201,
        message: 'Loggedout successfully!'
      };
    } catch (error) {
      console.log(error);
      return {
        date: null,
        status: 500,
        message: "Error",
      };
    }
  }

  async signUp(data: any) {
    try {
      console.log("inside authController");
      let message = [];
      let responseMessage = {};
      const currentTimestamp = moment().format();
      let userData: any = {};
      // fromDB
      let isUserExist = false;
      let isOtpVerified = false;
      let isPasswordValide = false;
      let newUserId = uuidv4();

      //checking user exist in userdetails collection
      const checkUserExistResponse = await checkUserExist(data.phoneNumber, "phoneNumber");
      console.log("data.phoneNumber", data.phoneNumber);
      console.log("!!checkUserExistResponse", !!checkUserExistResponse);
      isUserExist = !!checkUserExistResponse;

      if (isUserExist) {
        userData = checkUserExistResponse;
        console.log("userData", userData);
        responseMessage = {
          ...responseMessage,
          checkUserExist: true,
        };
      }

      // create user
      if (!isUserExist) {
        let createUserControllerData = {};

        createUserControllerData = {
          ...createUserControllerData,
          userId: newUserId,
          createdAt: "",
          createdBy: newUserId,
          updatedAt: "",
          updatedBy: "",
          password: data.password,
          image: "",
          name: "",
          gender: "",
          userType: data.userType,
          phoneNumber: data.phoneNumber,
          emailId: "",
          status: "CREATED",
          isPhoneNumberValidated: isOtpVerified,
          isEmailIdValidated: false,
          joinedThrough: data.channel,
          referralCode: "",
          referredBy: "",
        };

        const createUserControllerResponse = await createUserController.createUserController(createUserControllerData);
        if (!createUserControllerResponse) {
          console.log("Something went wrong in createUserControllerResponse");
          return false;
        }
        console.log("createUserControllerResponse", createUserControllerResponse);
        if (createUserControllerResponse) {
          userData = createUserControllerResponse;
          console.log("userData", userData);
          responseMessage = {
            ...responseMessage,
            createUserControllerResponse,
            userCreated: true,
          };
        }
      }

      message.push(responseMessage);

      return { message };
    }
    catch (error) {
      console.log(error);
      return { message: "Error" };
    }
  }


  checkLoggedin = async (data, key: string = "sessionDetailsId") => {
    console.log("inside checkLoggedin");
    const checkLoggedinResponse = await sessionDetails.findOne({ [key]: data });

    console.log("checkLoggedinResponse", checkLoggedinResponse);
    return checkLoggedinResponse;
  };
}
