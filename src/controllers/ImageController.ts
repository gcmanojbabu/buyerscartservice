import { Request, Response, NextFunction } from "express";
import { IConfig } from "../models/IConfig.model";
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require("../../config/keys").config;
const config = configs["APP_LEVEL_CONFIG"];
import { v4 as uuidv4 } from "uuid";
var jwt = require("jsonwebtoken");
var fs = require("fs");
var privateKey = fs.readFileSync("certificates/jwt/private.key");

import { checkUserExist } from "./authController";
import { JwtToken } from "../service/jwt";
import { Feedback } from "../service/Feedback";

export async function imageController(req: Request, res: Response, next: NextFunction) {
  const addFeedbackRequest = req.body;
  console.log('req.params.productId', req.params.productId)
  console.log('addFeedbackRequest', addFeedbackRequest)
  const addFeedbackResponse = await new Feedback().addFeedback(addFeedbackRequest);

  res.status(200).send({ status: "Success", addFeedbackResponse });
}

// export async function getFeedbacksByIdController(req: Request, res: Response, next: NextFunction) {
//   console.log('inside getFeedbacksByIdController')
//   console.log('req.params.productId', req.params.productId)
//   const getFeedbackByIdRequest = {
//     productId: req.params.productId
//   }

//   const getFeedbacksByIdResponse = await new Feedback().getFeedbacks(getFeedbackByIdRequest);
//   console.log('getFeedbacksByIdResponse', getFeedbacksByIdResponse)
//   try {
//     let responseData: any = getFeedbacksByIdResponse;
//     console.log('responseData', responseData)

//     console.log('token.message[0].getFeedbacksResponse', responseData.message[0].getFeedbacksResponse);
//     responseData = responseData.message[0].getFeedbacksResponse
//     console.log('responseData2', responseData)

//     let temp = []
//     responseData.forEach((element, index) => {
//       element = {
//         feedbackId: element.feedbackId,
//         userId: element.userId,
//         productId: element.productId,
//         status: element.status,
//         message: element.message,
//         rating: element.rating,
//         media: element.media,
//         createdAt: element.createdAt,
//       }
//       console.log('element', element)
//       temp.push(element)
//     })
//     responseData = temp

//     res.status(200).send({ status: "Success", data: responseData, message: 'got Feedback details successfully' });
//   }
//   catch (error) {
//     console.log(error);
//     res.status(500).send({ status: "Error" });
//   }
// }
