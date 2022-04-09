var jwt = require("jsonwebtoken");
var fs = require("fs");

var privateKey = fs.readFileSync("certificates/jwt/private.key");


// var token = jwt.sign(ob, privateKey, { algorithm: "RS256" });
// console.log("Generated token", token);
// // var cert = fs.readFileSync('private.key');
// // var value = jwt.sign(ob, privateKey, { algorithm: 'RS256' });
// jwt.verify(
//   token,
//   privateKey,
//   { algorithms: ["RS256"] },
//   function (err, decoded) {
//     console.log(decoded, err);
//   }
// );

export class JwtToken {
  async generateToken(data: any) {
    try {
      console.log("inside jwt generateToken");
      let message = [];

      var token = jwt.sign(data, privateKey, { expiresIn: '1h' }, { algorithm: "RS256" });
      console.log("first", token)
      message.push(token);

      return {
        date: null,
        statusCode: 200,
        message,
      };
    } catch (error) {
      console.log(error);
      return {
        date: null,
        statusCode: 500,
        message: "Error",
      };
    }
  }
}
