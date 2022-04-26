import { Request, Response, NextFunction } from "express";
import { IConfig } from "../models/IConfig.model";
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require("../../config/keys").config;
const config = configs["APP_LEVEL_CONFIG"];
// import userDetailSchema from '../models/IUserDetail.model'
const userdetails = require("../models/IUserDetails.model");
const otpDetails = require("../models/IOtpDetails.model");
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { OtpGenerator } from "../service/OtpGenerator";
import { JwtToken } from "../service/jwt";
import { Auth } from "../service/AuthDetails";
const moment = require("moment");
const createUserController = require("../controllers/createUserController");
const SessionController = require("./SessionController");
const otpController = require("./otpController");

var jwt = require("jsonwebtoken");
var fs = require("fs");
var privateKey = fs.readFileSync("certificates/jwt/private.key");

export const logoutController = async (req: Request, res: Response, next: NextFunction) => {
  console.log("inside logoutController");
  const logoutRequest = req.body;
  const logoutResponse = await new Auth().logout(logoutRequest);
  res.status(logoutResponse.status).send(logoutResponse);
}

export const authController = async (req: Request, res: Response, next: NextFunction) => {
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
    const checkUserExistResponse = await checkUserExist(req.body.phoneNumber, "phoneNumber");
    console.log("req.body.phoneNumber", req.body.phoneNumber);
    console.log("!!checkUserExistResponse", !!checkUserExistResponse);
    isUserExist = !!checkUserExistResponse;

    if (isUserExist) {
      userData = checkUserExistResponse;
      console.log("userData", userData);
      responseMessage = {
        ...responseMessage,
        checkUserExistResponse,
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
        password: "",
        image: "",
        name: "",
        gender: "",
        userType: req.body.userType,
        phoneNumber: req.body.phoneNumber,
        emailId: "",
        status: "CREATED",
        isPhoneNumberValidated: isOtpVerified,
        isEmailIdValidated: false,
        joinedThrough: req.body.channel,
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
        };
      }
    }

    // Otp verification
    if (req.body.isOtpRequested) {
      let generateOtpData = {};

      generateOtpData = {
        ...generateOtpData,
        otpDetailsId: "",
        userId: userData.userId,
        createdAt: "",
        createdBy: userData.userId,
        updatedAt: "",
        updatedBy: "",
        otp: "",
        type: "login",
        expiry: "5",
        isConsumed: false,
      };
      console.log("generateOtpData", generateOtpData);
      const generateOtpResponse = await new OtpGenerator().generateOtp(generateOtpData);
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

    if (req.body.otpDetailsId && req.body.otp) {
      console.log("inside verify otp");
      let verifyOtpData = {};

      verifyOtpData = {
        ...verifyOtpData,
        otpDetailsId: req.body.otpDetailsId,
        otp: req.body.otp,
      };
      console.log("verifyOtpData", verifyOtpData);
      const verifyOtpResponse = await new OtpGenerator().generateOtp(verifyOtpData);
      console.log("verifyOtpResponse", verifyOtpResponse);
      if (!verifyOtpResponse) {
        console.log("Something went wrong in verifyOtpResponse");
        return false;
      }

      if (verifyOtpResponse.message[0].isOtpVerified) {
        isOtpVerified = true;
      }

      responseMessage = {
        ...responseMessage,
        isOtpVerified: verifyOtpResponse.message[0].isOtpVerified,
        verifyOtpResponse: verifyOtpResponse.message[0].updateOtpDetailsResponse
      };
    }

    // password verification
    if (req.body.password) {
      isPasswordValide = req.body.password === userData.password ? true : false;
      console.log("isPasswordValide", isPasswordValide);
      responseMessage = {
        ...responseMessage,
        isPasswordValide,
      };
    }

    // create session
    if (isUserExist && (isPasswordValide || isOtpVerified)) {
      let createSessionData = {};

      createSessionData = {
        ...createSessionData,
        userId: userData.userId,
        authToken: "",
        refreshToken: "",
        createdAt: "",
        createdBy: userData.userId,
        updatedAt: "",
        updatedBy: "",
        expiry: 1,
        loginThrough: req.body.channel,
        isLoggedOut: false,
      };

      const createSessionResponse = await SessionController.createSession(createSessionData);
      console.log("createSessionResponse", createSessionResponse);
      if (!createSessionResponse) {
        console.log("Something went wrong in createSessionResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        createSessionResponse,
      };
    }

    message.push(responseMessage);

    //jwt
    let jwtTokenData = {}

    let token: any = message;
    if (isUserExist) {
      console.log('token[0].checkUserExistResponse.userId', token[0].checkUserExistResponse.userId);
      token = token[0].checkUserExistResponse;
    }
    else {
      console.log('token[0].createUserControllerResponse', token[0].createUserControllerResponse);
      token = token[0].createUserControllerResponse;
    }

    if (req.body.isOtpRequested) {
      console.log('message[0].generateOtpResponse.message[0].generateOtpResponse.otp', message[0].generateOtpResponse.message[0].generateOtpResponse.otp);
      token.otp = message[0].generateOtpResponse.message[0].generateOtpResponse.otp
      token.otpDetailsId = message[0].generateOtpResponse.message[0].generateOtpResponse.otpDetailsId

      jwtTokenData = {
        userData: {
          userId: token.userId,
          image: token.image,
          name: token.name,
          gender: token.gender,
          userType: token.userType,
          phoneNumber: token.phoneNumber,
          emailId: token.emailId,
          status: token.status,
          joinedThrough: token.joinedThrough,
          referralCode: token.referralCode,
          iss: "http://buyerscart.in",
        },
        otpData: {
          otpDetailsId: token.otpDetailsId,
        }
      }
    }

    if (!req.body.isOtpRequested) {
      console.log('message[0].createSessionResponse.sessionDetailsId', message[0].createSessionResponse.sessionDetailsId);
      token.sessionDetailsId = message[0].createSessionResponse.sessionDetailsId
      token.authToken = message[0].createSessionResponse.authToken

      jwtTokenData = {
        userData: {
          userId: token.userId,
          image: token.image,
          name: token.name,
          gender: token.gender,
          userType: token.userType,
          phoneNumber: token.phoneNumber,
          emailId: token.emailId,
          status: token.status,
          joinedThrough: token.joinedThrough,
          referralCode: token.referralCode
        },
        sessionData: {
          sessionDetailsId: token.sessionDetailsId,
          authToken: token.authToken
        },
        iss: "http://buyerscart.in"
      }
    }
    var jwtToken = await new JwtToken().generateToken(jwtTokenData);
    console.log("Generated token", jwtToken);

    res.status(200).send({ status: "Success", data: { jwtToken }, message: 'authenticated successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "Error" });
  }
}

export const loginController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log("inside loginController");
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
    const checkUserExistResponse = await checkUserExist(req.body.phoneNumber, "phoneNumber");
    console.log("req.body.phoneNumber", req.body.phoneNumber);
    console.log("!!checkUserExistResponse", !!checkUserExistResponse);
    isUserExist = !!checkUserExistResponse;

    if (isUserExist) {
      userData = checkUserExistResponse;
      console.log("userData", userData);
      responseMessage = {
        ...responseMessage,
        isUserExist,
        checkUserExistResponse,
      };
    }

    // password verification
    if (req.body.password) {
      isPasswordValide = req.body.password === userData.password ? true : false;
      console.log("isPasswordValide", isPasswordValide);
      responseMessage = {
        ...responseMessage,
        isPasswordValide,
      };
    }

    // create session
    if (isUserExist && isPasswordValide) {
      let createSessionData = {};

      createSessionData = {
        ...createSessionData,
        userId: userData.userId,
        authToken: "",
        refreshToken: "",
        createdAt: "",
        createdBy: userData.userId,
        updatedAt: "",
        updatedBy: "",
        expiry: 1,
        loginThrough: req.body.channel,
        isLoggedOut: false,
      };

      const createSessionResponse = await SessionController.createSession(createSessionData);
      console.log("createSessionResponse", createSessionResponse);
      if (!createSessionResponse) {
        console.log("Something went wrong in createSessionResponse");
        return false;
      }
      responseMessage = {
        ...responseMessage,
        createSessionResponse,
      };
    }

    message.push(responseMessage);

    //jwt
    let jwtTokenData = {}

    let token: any = message;
    if (isUserExist) {
      console.log('token[0].checkUserExistResponse.userId', token[0].checkUserExistResponse.userId);
      token = token[0].checkUserExistResponse;
    }

    console.log('message[0].createSessionResponse.sessionDetailsId', message[0].createSessionResponse.sessionDetailsId);
    token.sessionDetailsId = message[0].createSessionResponse.sessionDetailsId
    token.authToken = message[0].createSessionResponse.authToken

    jwtTokenData = {
      isUserExist: isUserExist,
      userData: {
        userId: token.userId,
        image: token.image,
        name: token.name,
        gender: token.gender,
        userType: token.userType,
        phoneNumber: token.phoneNumber,
        emailId: token.emailId,
        status: token.status,
        joinedThrough: token.joinedThrough,
        referralCode: token.referralCode
      },
      sessionData: {
        sessionDetailsId: token.sessionDetailsId,
        authToken: token.authToken
      },
      iss: "http://www.buyerscart.in"
    }

    var jwtToken = await new JwtToken().generateToken(jwtTokenData);
    console.log("Generated token", jwtToken);

    res.status(200).send({ status: "Success", data: { jwtToken }, message: 'authenticated successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "Error" });
  }
}

export async function signUpController(req: Request, res: Response, next: NextFunction) {
  const signUpRequest = req.body;
  const signUpResponse = await new Auth().signUp(signUpRequest);

  try {
    let responseData: any = signUpResponse;
    responseData = {
      isUserCreated: responseData.message[0].userCreated ? true : false,
      isUserExisted: responseData.message[0].checkUserExist ? true : false,
    }

    res.status(200).send({ status: "Success", data: responseData, message: 'SignUp successfully' });
  }
  catch (error) {
    console.log(error);
    res.status(500).send({ status: "Error" });
  }
}

export const checkUserExist = async (data, key: string = "phoneNumber") => {
  console.log("inside checkUserExist");
  const getUserDetailsResponse = await userdetails.findOne({ [key]: data });

  console.log("getUserDetailsResponse", getUserDetailsResponse);
  // return !!getUserDetailsResponse // return as boolean
  return getUserDetailsResponse;
};

export const getOtpDetails = async (data, key: string = "otpDetailsId") => {
  console.log("inside getOtpDetails");
  const getOtpDetailsResponse = await otpDetails.findOne({ [key]: data });

  console.log("getOtpDetailsResponse", getOtpDetailsResponse);
  // return !!getOtpDetailsResponse // return as boolean
  return getOtpDetailsResponse;
};

export const getUserDetails = async () => {
  // not used
  console.log("inside getUserDetails");
  // read all record of all user
  try {
    const getUserDetailsResponse = await userdetails.find();
    return getUserDetailsResponse;
  } catch (err) {
    console.log("err", err);
    return [];
  }
};

export const getUserDetail = async (data) => {
  // not used
  try {
    console.log("inside getUserDetail");
    // read all record of one user
    const getUserDetailResponse = await userdetails.findById(data);

    return getUserDetailResponse;
  } catch (err) {
    console.log("err", err);
    return [];
  }
};
