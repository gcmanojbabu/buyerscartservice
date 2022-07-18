const jwt = require('jsonwebtoken');
var fs = require("fs");

var privateKey = fs.readFileSync("certificates/jwt/private.key");

exports.withAuth = function (role) {
    return async (req, res, next) => {
        let token = req.headers.authorization;
        if (!token) {
            console.log('withAuth01')
            res.status(401).send({
                message: 'Authorisation token missing!'
            });
            return;
        }

        try {
            console.log('withAuth02')
            token = token.toString().split(' ')[1];
            const userDetails = jwt.verify(
                token,
                privateKey,
                { algorithm: "RS256" },
            );

            if (!(Date.now() <= userDetails.exp * 1000)) {
                console.log('withAuth03')
                res.status(400).send({
                    message: 'Session expired!'
                });
                // return;
                next();
            }
            console.log('withAuth04')


            // if ((role && role === 'admin' && userDetails.userType !== 'admin')) {
            //     res.status(401).send({
            //         message: 'Access Denied'
            //     });
            // }

            next();

        } catch (error) {
            console.log('withAuth05')
            res.status(401).send({
                message: 'Invalid authorisation token'
            });
            return;
            // next();
        }
    };
}
