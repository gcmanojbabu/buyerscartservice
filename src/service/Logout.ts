import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "../controllers/authController";

const moment = require("moment");
const otpDetails = require("../models/IOtpDetails.model");
const sessionDetails = require("../models/ISessionDetails.model");

export class Logout {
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

  checkLoggedin = async (data, key: string = "sessionDetailsId") => {
    console.log("inside checkLoggedin");
    const checkLoggedinResponse = await sessionDetails.findOne({ [key]: data });

    console.log("  checkLoggedinResponse", checkLoggedinResponse);
    return checkLoggedinResponse;
  };
}
