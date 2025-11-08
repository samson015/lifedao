require('dotenv').config();

module.exports = {
    email: process.env.EMAIL,
    password: process.env.PASSWORD,
    inviteCode: process.env.INVITE_CODE
};
