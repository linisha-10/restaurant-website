const nodemailer = require("nodemailer");
require("dotenv").config();

const sendMail = async ({ fullname, email, subject, message }) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // 1. Email to Restaurant
  const restaurantHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; padding: 24px; border-radius: 8px; background-color: #fafafa;">
      <div style="text-align: center;">
        <h2 style="color:rgb(60, 48, 48); font-size: 22px;"> New Message from Website</h2>
      </div>
      <div style="margin-top: 20px; font-size: 16px; color: #333;">
        <p><strong>Name:</strong> ${fullname}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      </div>
      <hr style="margin: 30px 0;" />
      <div style="font-size: 12px; color: #888; text-align: center;">
        Sent on: ${new Date().toLocaleString()}<br/>
        <em>This message was sent from your restaurant website contact form.</em>
      </div>
    </div>
  `;

  const mailToRestaurant = {
    from: `"${fullname} (Contact Form)" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `New Contact Form: ${subject}`,
    html: restaurantHtml,
  };

  //  2. Email to Customer
  const userHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; padding: 24px; border-radius: 8px; background-color: #fafafa;">
      <div style="text-align: center;">
        <h2 style="color: #4CAF50;">🎉 Thank you for contacting Velvet Spoon!</h2>
      </div>
      <div style="margin-top: 20px; font-size: 16px; color: #333;">
        <p>Hi ${fullname},</p>
        <p>We’ve received your message regarding: <strong>${subject}</strong></p>
        <p>One of our team members will contact you shortly.</p>
        <br/>
        <p> Velvet Spoon Team</p>
      </div>
    </div>
  `;

  const mailToCustomer = {
    from: `"Velvet Spoon Restaurant" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "We've received your message!",
    html: userHtml,
  };

  try {
    await transporter.sendMail(mailToRestaurant); 
    await transporter.sendMail(mailToCustomer);   
    console.log("Emails sent to restaurant and customer");
  } catch (error) {
    console.error("Failed to send emails:", error);
    throw error;
  }
};

module.exports = sendMail;
