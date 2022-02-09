"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router = require('express').Router();
const healthController_1 = require("../controllers/healthController");
router.get('/health', healthController_1.healthStatus);
module.exports = router;
//# sourceMappingURL=index.js.map