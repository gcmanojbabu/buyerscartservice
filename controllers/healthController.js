"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.healthStatus = void 0;
// import statusMessage from '../helpers/statusMessage';
function healthStatus(req, res, next) {
    res.status(200).send({ message: 'Identity Service health is good!' });
}
exports.healthStatus = healthStatus;
//# sourceMappingURL=healthController.js.map