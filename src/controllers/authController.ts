import { Request, Response, NextFunction } from 'express';
import { IConfig } from '../models/IConfig.model';
// import statusMessage from '../helpers/statusMessage';
const configs: IConfig = require('../../config/keys').config;
const config = configs['APP_LEVEL_CONFIG'];
// import userDetailSchema from '../models/IUserDetail.model'
const userdetails = require('../models/IUserDetails.model')
import { v4 as uuidv4 } from 'uuid';
const moment = require("moment");
const createUserController = require("../controllers/createUserController");

// export const auth = async (req: Request, res: Response, next: NextFunction) => {
//     // console.log('config.rootDir', config.rootDir)

//     req.body = {
//         userTitle: 'login ',
//         body: "user3"
//     }

//     // save
//     const newPost = new userdetails(req.body);
//     try {
//         const post = await newPost.save();
//         if (!post) throw Error('Something went wrong with the post')
//         res.status(200).json(post);
//     } catch (error) {
//         res.status(400).json({ msg: error })
//     }

//     // // read all
//     // try {
//     //     const posts = await userdetails.find('62083f5ed09a790eb7ede254');
//     //     if (!posts) throw Error('No Items');
//     //     else {
//     //         console.log('posts', posts);

//     //     }
//     //     res.status(200).json(posts);
//     // } catch (err) {
//     //     res.status(400).json({ mesg: err })
//     // }

//     // // read one
//     // try {
//     //     const posts = await userdetails.findById('62083f5ed09a790eb7ede254');
//     //     if (!posts) throw Error('No Items');
//     //     else {
//     //         console.log('posts', posts);
//     //     }
//     //     res.status(200).json(posts);
//     // } catch (err) {
//     //     res.status(400).json({ mesg: err })
//     // }

//     // // update
//     // try {
//     //     const post = await userdetails.findByIdAndUpdate('62083f5ed09a790eb7ede254', req.body);
//     //     if (!post) throw Error('Something went wrong while updating the post');
//     //     else {
//     //         console.log('posts', post);
//     //     }
//     //     res.status(200).json({ success: true });
//     // } catch (err) {
//     //     res.status(400).json({ msg: err });
//     // }

//     // // delete
//     // try {
//     //     const post = await userdetails.findByIdAndDelete('62083f5ed09a790eb7ede254');
//     //     if (!post) throw Error('No Items');
//     //     else {
//     //         console.log('post', post);
//     //     }
//     //     res.status(200).json(post);
//     // } catch (err) {
//     //     res.status(400).json({ mesg: err })
//     // }

// }

// export const auth = async (req: Request, res: Response, next: NextFunction) => {
//     const randomId = uuidv4();
//     const currentTimestamp = moment().format();

//     req.body = {
//         userId: randomId,
//         createdAt: currentTimestamp,
//         createdBy: randomId,
//         updatedAt: '',
//         updatedBy: '',
//         password: 's53e3@de',
//         image: 'image here',
//         name: 'Arun',
//         gender: 'male',
//         userType: 'customer',
//         phoneNumber: '8956784523',
//         emailId: 'ahrsadss@s.ssas',
//         status: 'active',
//         isPhoneNumberValidated: true,
//         isEmailIdValidated: false,
//         joinedThrough: 'web',
//         referralCode: 'jjsafd78dsfkljfsd',
//         referredBy: randomId + 55,
//     }

//     // // save
//     // const newPost = new userdetails(req.body);
//     // try {
//     //     const post = await newPost.save();
//     //     if (!post) throw Error('Something went wrong with the post')
//     //     res.status(200).json(post);
//     // } catch (error) {
//     //     res.status(400).json({ msg: error })
//     // }

// }

export const authController = async (req: Request, res: Response, next: NextFunction) => {
    console.log('inside authController');

    const randomId = uuidv4();
    const currentTimestamp = moment().format();

    //TODO: to be removed
    req.body = {
        phoneNumber: '7856125978',
        isOtpRequested: true
    }

    // fromBD
    let isUserExist = false

    //checking user exist in userdetails collection
    isUserExist = false;

    // Otp handling
    let isOtpVerified = false
    if (req.body.isOtpRequested) {
        isOtpVerified = true
    }

    if (!isUserExist) {
        console.log('!isUserExist', !isUserExist);

        const createUserControllerResponse = await createUserController.createUserController(req.body);

    }

    res.status(200).send({ status: 'Success' })
}

