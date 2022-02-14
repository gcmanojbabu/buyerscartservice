import { Request, Response, NextFunction } from 'express';
import { IConfig } from '../models/IConfig.model';
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require('../../config/keys').config;
const config = configs['APP_LEVEL_CONFIG'];
const sessionDetails = require('../models/ISessionDetails.model')
import { v4 as uuidv4 } from 'uuid';
const moment = require("moment");

export const createSession = async (data: any) => {

    console.log('inside SessionController');
    console.log('data', data)
    const sessionDetailsId = uuidv4();
    const authToken = uuidv4();
    const currentTimestamp = moment().format();

    let createUserData = {}

    createUserData = {
        ...createUserData,

        sessionDetailsId: sessionDetailsId,
        userId: data.userId,
        authToken: authToken,
        refreshToken: data.refreshToken,
        createdAt: currentTimestamp,
        createdBy: data.createdBy,
        updatedAt: data.updatedAt,
        updatedBy: data.updatedBy,
        expiry: moment(currentTimestamp).add(data.expiry, 'hours'),
        loginThrough: data.loginThrough,
        isLoggedOut: data.isLoggedOut,
    }

    // create session
    const newPost = new sessionDetails(createUserData);
    try {  // TODO: const createSessionResponse = await newPost.save(); needs to be uncommented
        const createSessionResponse = await newPost.save();
        console.log('createSessionResponse', createSessionResponse);
        console.log('user created!',);

        return true
    } catch (error) {
        console.log('user not created!',);
        console.log(error);
        return false
    }

}



