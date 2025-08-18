const nodemailer = require("nodemailer");
// require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: "zidiamira290@gmail.com",
    pass: "yyjs djwf qthi ryci",
  },
});

module.exports = transporter;
