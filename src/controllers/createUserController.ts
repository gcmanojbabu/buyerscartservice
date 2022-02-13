import { Request, Response, NextFunction } from 'express';
import { IConfig } from '../models/IConfig.model';
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require('../../config/keys').config;
const config = configs['APP_LEVEL_CONFIG'];
// import userDetailSchema from '../models/IUserDetail.model'
const userdetails = require('../models/IUserDetails.model')
import { v4 as uuidv4 } from 'uuid';
const moment = require("moment");

export const createUserController = async (req: Request, res: Response, next: NextFunction) => {

    console.log('inside createUserController');

    console.log('req', req)
    // const randomId = uuidv4();
    // const currentTimestamp = moment().format();


    // // save
    // const newPost = new userdetails(req.body);
    // try {
    //     const post = await newPost.save();
    //     if (!post) throw Error('Something went wrong with the post')
    //     res.status(200).json(post);
    // } catch (error) {
    //     res.status(400).json({ msg: error })
    // }

}



