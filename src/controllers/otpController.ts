import { Request, Response, NextFunction } from 'express';
import { IConfig } from '../models/IConfig.model';
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require('../../config/keys').config;
const config = configs['APP_LEVEL_CONFIG'];
const moment = require("moment");
import { v4 as uuidv4 } from 'uuid';
const sessionDetails = require('../models/ISessionDetails.model')
const otpDetails = require('../models/IOtpDetails.model')

export const generateOtp = async (data: any) => {

    console.log('inside generateOtp');
    console.log('data', data)
    const currentTimestamp = moment().format();

    let generateOtpData = {}

    generateOtpData = {
        ...generateOtpData,
        otpDetailsId: currentTimestamp,
        userId: data.userId,
        createdAt: currentTimestamp,
        createdBy: data.createdBy,  // TODO: add in schema
        updatedAt: data.updatedAt,
        updatedBy: data.updatedBy,
        otp: '125467',     // needs to be generated
        type: data.type,
        expiry: moment(currentTimestamp).add(data.expiry, 'minutes'),
        isConsumed: data.isConsumed,
    }

    // generate otp
    const newPost = new otpDetails(generateOtpData);
    try {
        const generateOtpResponse = await newPost.save();
        console.log('otp generated!');
        console.log('generateOtpResponse', generateOtpResponse);

        return true
    } catch (error) {
        console.log('otp not generated!');
        console.log(error);
        return false
    }

}



