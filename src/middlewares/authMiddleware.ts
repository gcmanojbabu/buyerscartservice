const jwt = require('jsonwebtoken');
var fs = require("fs");

var privateKey = fs.readFileSync("certificates/jwt/private.key");

exports.withAuth = function (role) {
    return async (req, res, next) => {
        let token = req.headers.authorization;
        if (!token) {
            res.status(401).send({
                message: 'Authorisation token missing!'
            });
            return;
        }

        try {
            token = token.toString().split(' ')[1];
            const userDetails = jwt.verify(
                token,
                privateKey,
                { algorithm: "RS256" },
            );

            if (!(Date.now() <= userDetails.exp * 1000)) {
                res.status(400).send({
                    message: 'Session expired!'
                });
                return;
                // next();
            }

            // if ((role && role === 'admin' && userDetails.userType !== 'admin')) {
            //     res.status(401).send({
            //         message: 'Access Denied'
            //     });
            // }

            // next();

        } catch (error) {
            res.status(401).send({
                message: 'Invalid authorisation token'
            });
            return;
            // next();
        }
    };
}
