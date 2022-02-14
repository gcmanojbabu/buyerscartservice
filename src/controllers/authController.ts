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
const SessionController = require('./SessionController');
const otpController = require('./otpController');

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
    try {
        console.log('inside authController');

        const currentTimestamp = moment().format();
        let userData: any = {}
        // fromDB
        let isUserExist = false
        let isOtpVerified = false
        let isPasswordValide = false
        let newUserId = uuidv4();

        //checking user exist in userdetails collection
        const checkUserExistResponse = await checkUserExist(req.body.phoneNumber, 'phoneNumber');
        console.log('req.body.phoneNumber', req.body.phoneNumber)
        console.log('!!checkUserExistResponse', !!checkUserExistResponse);
        isUserExist = !!checkUserExistResponse;

        if (isUserExist) {
            userData = checkUserExistResponse
            console.log('userData', userData);
        }

        // Otp verification
        if (req.body.isOtpRequested) {
            let generateOtpData = {}

            generateOtpData = {
                ...generateOtpData,
                otpDetailsId: '',
                userId: isUserExist ? userData.userId : newUserId,
                createdAt: '',
                createdBy: isUserExist ? userData.userId : newUserId,
                updatedAt: '',
                updatedBy: '',
                otp: '',
                type: 'login',
                expiry: '5',
                isConsumed: false,
            }

            const otpControllerResponse = await otpController.generateOtp(generateOtpData)
            console.log('otpControllerResponse', otpControllerResponse);
            if (!otpControllerResponse) {
                console.log('Something went wrong in otpControllerResponse');
                return false;
            }


            isOtpVerified = true // verify otp
        }

        // res.status(200).send({ status: 'Success' }); return true //TODO: to be removed

        // create user
        if (!isUserExist && isOtpVerified) {
            let createUserControllerData = {}

            createUserControllerData = {
                ...createUserControllerData,
                userId: newUserId,
                createdAt: '',
                createdBy: newUserId,
                updatedAt: '',
                updatedBy: '',
                password: '',
                image: '',
                name: '',
                gender: '',
                userType: req.body.customer,
                phoneNumber: req.body.phoneNumber,
                emailId: '',
                status: 'created',
                isPhoneNumberValidated: isOtpVerified,
                isEmailIdValidated: false,
                joinedThrough: req.body.channel,
                referralCode: '',
                referredBy: '',
            }

            const createUserControllerResponse = await createUserController.createUserController(createUserControllerData);
            console.log('createUserControllerResponse', createUserControllerResponse);
            if (!createUserControllerResponse) {
                console.log('Something went wrong in createUserControllerResponse');
                return false;
            }
        }

        // password verification
        if (req.body.password) {
            isPasswordValide = req.body.password === userData.password ? true : false;
            console.log('isPasswordValide', isPasswordValide);
        }

        if (isUserExist && (isPasswordValide || isOtpVerified)) {
            let createSessionData = {}

            createSessionData = {
                ...createSessionData,
                userId: userData.userId,
                authToken: '',
                refreshToken: '',
                createdAt: '',
                createdBy: userData.userId,
                updatedAt: '',
                updatedBy: '',
                expiry: 1,
                loginThrough: req.body.channel,
                isLoggedOut: false,
            }

            const createSessionResponse = await SessionController.createSession(createSessionData)
            console.log('createSessionResponse', createSessionResponse);
            if (!createSessionResponse) {
                console.log('Something went wrong in createSessionResponse');
                return false;
            }
        }

        res.status(200).send({ status: 'Success' })
    } catch (error) {
        console.log(error);
        res.status(400).send({ status: 'Error' })
    }

}



export const checkUserExist = async (data, key: string = 'phoneNumber') => {
    console.log('inside checkUserExist');
    const getUserDetailsResponse = await userdetails.findOne({ [key]: data });

    console.log('getUserDetailsResponse - ', getUserDetailsResponse);
    // return !!getUserDetailsResponse // return as boolean
    return getUserDetailsResponse
}

export const getUserDetails = async () => {
    console.log('inside getUserDetails');
    // read all record of all user
    try {
        const getUserDetailsResponse = await userdetails.find();
        return getUserDetailsResponse
    } catch (err) {
        console.log('err', err);
        return []
    }
}

export const getUserDetail = async (data) => {
    try {
        console.log('inside getUserDetail');
        // read all record of one user
        const getUserDetailResponse = await userdetails.findById(data);

        return getUserDetailResponse
    } catch (err) {
        console.log('err', err);
        return []
    }
}
