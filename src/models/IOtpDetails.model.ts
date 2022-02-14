const mongoose2 = require('mongoose');
const Schema2 = mongoose2.Schema;

const otpDetailsSchema = new Schema2({
    otpDetailsId: {
        type: String,
        required: true,
    },
    userId: {
        type: String,
        required: true,
    },
    otp: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
    expiry: {
        type: String,
        required: true,
    },
    isConsumed: {
        type: String,
        required: true,
    }
});

module.exports = mongoose2.model('otpDetails', otpDetailsSchema)

// otpDetailsId:
// userId:
// otp:
// type:
// expiry:
// isConsumed: