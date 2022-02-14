import { Request, Response, NextFunction } from 'express';
import { IConfig } from '../models/IConfig.model';
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require('../../config/keys').config;
const config = configs['APP_LEVEL_CONFIG'];
const userdetails = require('../models/IUserDetails.model')
import { v4 as uuidv4 } from 'uuid';
const moment = require("moment");

export const createUserController = async (data: any) => {

    console.log('inside createUserController');
    console.log('data', data)
    const currentTimestamp = moment().format();

    let CreateUserData = {}

    CreateUserData = {
        ...CreateUserData,

        userId: data.userId,
        createdAt: currentTimestamp,
        createdBy: data.createdBy,
        updatedAt: data.updatedAt,
        updatedBy: data.updatedBy,
        password: data.password,
        image: data.image,
        name: data.name,
        gender: data.gender,
        userType: data.userType,
        phoneNumber: data.phoneNumber,
        emailId: data.emailId,
        status: data.status,
        isPhoneNumberValidated: data.isPhoneNumberValidated,
        isEmailIdValidated: data.isEmailIdValidated,
        joinedThrough: data.joinedThrough,
        referralCode: data.referralCode,
        referredBy: data.referredBy,
    }

    // create account
    const newPost = new userdetails(CreateUserData);
    try { // TODO: const createUserResponse = await newPost.save(); needs to be uncommented
        const createUserResponse = await newPost.save();
        console.log('createUserResponse', createUserResponse);
        console.log('user created!',);

        return createUserResponse
    } catch (error) {
        console.log(error);
        return false
    }

}



