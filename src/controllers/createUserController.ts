import { Request, Response, NextFunction } from 'express';
import { IConfig } from '../models/IConfig.model';
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require('../../config/keys').config;
const config = configs['APP_LEVEL_CONFIG'];
// import userDetailSchema from '../models/IUserDetail.model'
const userdetails = require('../models/IUserDetails.model')
import { v4 as uuidv4 } from 'uuid';
const moment = require("moment");

export const createUserController = async (data: any) => {

    console.log('inside createUserController');
    console.log('data', data)

    let dataForcreateUser = {}

    dataForcreateUser = {
        ...dataForcreateUser,

        userId: data.userId,
        createdAt: data.createdAt,
        createdBy: data.createdBy,
        updatedAt: '',
        updatedBy: '',
        password: '',
        image: '',
        name: '',
        gender: '',
        userType: data.userType,
        phoneNumber: data.phoneNumber,
        emailId: '',
        status: data.status,
        isPhoneNumberValidated: data.isPhoneNumberValidated,
        isEmailIdValidated: false,
        joinedThrough: data.joinedThrough,
        referralCode: '',
        referredBy: '',
    }

    // create account
    const newPost = new userdetails(dataForcreateUser);
    try {
        // const createUserResponse = await newPost.save();
        // if (!createUserResponse) throw Error('Something went wrong with create account');
        // console.log('user created!',);
        // console.log('createUserResponse', createUserResponse);

        return true
    } catch (error) {
        console.log(error);
        return false
    }

}



