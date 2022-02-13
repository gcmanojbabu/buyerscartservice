import { Request, Response, NextFunction } from 'express';
import { IConfig } from '../models/IConfig.model';
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require('../../config/keys').config;
const config = configs['APP_LEVEL_CONFIG'];
const sessionDetails = require('../models/ISessionDetails.model')
import { v4 as uuidv4 } from 'uuid';
const moment = require("moment");

export const createSessionController = async (data: any) => {

    console.log('inside createSessionController');
    console.log('data', data)
    const randomId = uuidv4();

    let CreateUserData = {}

    CreateUserData = {
        ...CreateUserData,

        sessionDetailsId: randomId,
        userId: '',
        authToken: '',
        refreshToken: '',
        createdAt: '',
        createdBy: '',
        updatedAt: '',
        updatedBy: '',
        expiry: '',
        loginThrough: '',
        isLoggedOut: ''
    }

    // create session
    const newPost = new sessionDetails(CreateUserData);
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



