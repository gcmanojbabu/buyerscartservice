import { IConfig } from '../models/IConfig.model';

const express = require('express');
const mongoose = require('mongoose');
const logger = require('morgan');
const bodyParser = require('body-parser');
const cors = require('cors');
import cookieParser = require('cookie-parser');

const config: IConfig = require('../config/keys').config;
import indexRouter = require('../routes/index');
import { Request, Response, NextFunction } from 'express';

// Todo should add logger
const app = express();

// mongo dp connection
// mongoose.Promise = global.Promise;
// mongoose.connect(
//     config.DBSERVICE.mongoConnectionString,
//     {
//         useNewUrlParser: true,
//         useUnifiedTopology: true,
//         useFindAndModify: false,
//         useCreateIndex: true,
//     },
//     (err: any, db: any) => {
//         if (!err) {
//             console.log('Database Connected!');
//         } else {
//             console.log('Database Not Connected!');
//         }
//     }
// );

const corsOptions = {
    origin: function (origin: any, callback: any) {
        if (config.APP_LEVEL_CONFIG.whitelist === origin || !origin) {
            callback(null, true);
        } else {
            callback(new Error("Hmm! I can't allow you"));
        }
    },
    optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(logger('dev'));
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(function (req, res, next) {
    req.body['deviceType'] = req.headers['device-type'];
    next();
});

app.use(config.APP_LEVEL_CONFIG.appPrefixURL, indexRouter);

const PORT = process.env.PORT || config.APP_LEVEL_CONFIG.port;
var listener = app.listen(PORT, function () {
    console.log('Server Started on port ' + listener.address().port);
});