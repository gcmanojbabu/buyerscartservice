import { Request, Response, NextFunction } from 'express';
import { IConfig } from '../models/IConfig.model';
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require('../../config/keys').config;
const config = configs['APP_LEVEL_CONFIG'];
const moment = require("moment");
import { v4 as uuidv4 } from 'uuid';
import { checkUserExist } from './authController';
const sessionDetails = require('../models/ISessionDetails.model')
const otpDetails = require('../models/IOtpDetails.model')


export const otpController = async (req: Request, res: Response) => {
    try {
        console.log('inside otpController');
        console.log('req.body', req.body);
        const currentTimestamp = moment().format();
        let otpDetailsId = uuidv4();
        let isOtpVerified = false
        // generate otp
        if (!req.body.otp) {
            let generateOtpData = {}

            generateOtpData = {
                ...generateOtpData,
                otpDetailsId: otpDetailsId,
                userId: req.body.userId,
                createdAt: '',
                createdBy: req.body.userId,
                updatedAt: '',
                updatedBy: '',
                otp: '',
                type: 'login',
                expiry: '5',
                isConsumed: false,
            }
            const generateOtpResponse = await generateOtp(generateOtpData);
            console.log('generateOtpResponse', generateOtpResponse);
            if (!generateOtpResponse) {
                console.log('Something went wrong in generateOtpResponse');
                return false;
            }
        }

        // verify Otp
        if (req.body.otp) {
            let verifyOtpData = {}

            verifyOtpData = {
                ...verifyOtpData,
                phoneNumber: req.body.phoneNumber,
                otp: req.body.otp,
                // otpDetailsId: otpDetailsId,
                // userId: req.body.userId,
                // createdAt: '',
                // createdBy: req.body.userId,
                // updatedAt: '',
                // updatedBy: '',
                // otp: '',
                // type: 'login',
                // expiry: '5',
                // isConsumed: false,
            }
            const verifyOtpResponse = await verifyOtp(verifyOtpData, 'userId');
            console.log('verifyOtpResponse', verifyOtpResponse);
            if (!verifyOtpResponse) {
                console.log('Something went wrong in verifyOtpResponse');
                return false;
            }

            if ((req.body.otp === verifyOtpResponse.otp) && !verifyOtpResponse.isConsumed) {
                isOtpVerified = true
                console.log('isOtpVerified', isOtpVerified);
                let isConsumed = true  // needs to update in table 

                console.log('verifyOtpResponse._id', verifyOtpResponse._id);

                const updateOtpDetailsResponse = await updateOtpDetails(verifyOtpResponse._id, isConsumed);
                console.log('updateOtpDetailsResponse', updateOtpDetailsResponse);
                if (!updateOtpDetailsResponse) {
                    console.log('Something went wrong in updateOtpDetailsResponse');
                    return false;
                }
            }
        }

        res.status(200).send({ status: 'Success' })
        return true
    } catch (error) {
        console.log(error);
        res.status(400).send({ status: 'Error' })
        return false
    }
}

export const generateOtp = async (data: any) => {
    console.log('inside generateOtp');
    console.log('data', data)
    const currentTimestamp = moment().format();

    let generateOtpData = {}

    generateOtpData = {
        ...generateOtpData,
        otpDetailsId: data.otpDetailsId,
        userId: data.userId,
        createdAt: currentTimestamp,
        createdBy: data.createdBy,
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
        console.log('generateOtpResponse', generateOtpResponse);
        console.log('otp generated!');

        return true
    } catch (error) {
        console.log('otp not generated!');
        console.log(error);
        return false
    }

}

export const verifyOtp = async (data, key: string = 'userId') => {
    console.log('inside verifyOtp');

    const checkUserExistResponse = await checkUserExist(data.phoneNumber, 'phoneNumber');
    console.log('checkUserExistResponse.userId', checkUserExistResponse.userId);
    if (!checkUserExistResponse.userId) {
        console.log('Something went wrong in checkUserExistResponse.userId');
        return false;
    }

    const verifyOtpResponse = await otpDetails.findOne({ [key]: checkUserExistResponse.userId });

    console.log('verifyOtpResponse', verifyOtpResponse);
    return verifyOtpResponse
}

export const updateOtpDetails = async (otpDetailsId, isConsumed) => {
    try {
        console.log('inside updateOtpDetails');

        const data = { isConsumed: isConsumed }

        const updateOtpDetailsResponse = await otpDetails.findByIdAndUpdate(otpDetailsId, data);

        console.log('updateOtpDetails updated');
        return updateOtpDetailsResponse
    } catch (err) {
        return false
    }
}