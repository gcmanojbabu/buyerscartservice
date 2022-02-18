import { Request, Response, NextFunction } from "express";
import { IConfig } from "../models/IConfig.model";
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require("../../config/keys").config;
const config = configs["APP_LEVEL_CONFIG"];
import { v4 as uuidv4 } from "uuid";
import { checkUserExist } from "./authController";
import { OtpGenerator } from "../service/OtpGenerator";

export async function otpController(req: Request, res: Response, next: NextFunction) {
  const otpRequest = req.body;
  const OtpResponse = await new OtpGenerator().generateOtp(otpRequest);
  res.status(200).send({ status: "Success", OtpResponse });
}
