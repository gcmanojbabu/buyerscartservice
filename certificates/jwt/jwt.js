var jwt = require("jsonwebtoken");
var fs = require("fs");

var privateKey = fs.readFileSync("private.key");
const ob = {
  roles: ["creator", "viewer"],
  email: "balaji.r@purpleslate.in",
  active: true,
  clientId: "ed2d246b-43d1-48e3-b36b-8796134a9844",
  userType: "google",
  given_name: "Balaji",
  family_name: "R",
  name: "Balaji R",
  exp: 3245076362,
  iss: "https://",
};
var token = jwt.sign(ob, privateKey, { algorithm: "RS256" });
console.log("Generated token", token);
// var cert = fs.readFileSync('private.key');
// var value = jwt.sign(ob, privateKey, { algorithm: 'RS256' });
jwt.verify(
  token,
  privateKey,
  { algorithms: ["RS256"] },
  function (err, decoded) {
    console.log(decoded, err); // bar
  }
);
// console.log('Decrypted token', value);

// const fs = require("fs");
// const jwt = require("jsonwebtoken");

// // use 'utf8' to get string instead of byte array  (512 bit key)
// var privateKEY = fs.readFileSync("./private.key", "utf8");
// var publicKEY = fs.readFileSync("./public.key", "utf8");
// module.exports = {
//   sign: (payload, $Options) => {
//     /*
//    sOptions = {
//     issuer: "Authorizaxtion/Resource/This server",
//     subject: "iam@user.me",
//     audience: "Client_Identity" // this should be provided by client
//    }
//   */ // Token signing options
//     var signOptions = {
//       issuer: $Options.issuer,
//       subject: $Options.subject,
//       audience: $Options.audience,
//       expiresIn: "1h", // 30 days validity
//       algorithm: "RS256",
//     };
//     return jwt.sign(payload, privateKEY, signOptions);
//   },
//   verify: (token, $Option) => {
//     /*
//    vOption = {
//     issuer: "Authorization/Resource/This server",
//     subject: "iam@user.me",
//     audience: "Client_Identity" // this should be provided by client
//    }  ++
//   */
//     var verifyOptions = {
//       issuer: $Option.issuer,
//       subject: $Option.subject,
//       audience: $Option.audience,
//       expiresIn: "30d",
//       algorithm: ["RS256"],
//     };
//     try {
//       return jwt.verify(token, publicKEY, verifyOptions);
//     } catch (err) {
//       return false;
//     }
//   },
//   decode: (token) => {
//     return jwt.decode(token, { complete: true });
//     //returns null if token is invalid
//   },
// };
