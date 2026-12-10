const express = require("express");
const router = express.Router();
const sendMail = require("../sendEmail"); 

router.post("/send-email", async (req, res) => {
  try {
    const { fullname, email, subject, message } = req.body;

    if (!fullname || !email || !subject || !message) {
      return res.status(400).json({ error: "All fields are required." });
    }

    console.log(" Contact form received:", req.body); 

    await sendMail({ fullname, email, subject, message });

    res.status(200).json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error(" Error sending email:", error);
    res.status(500).json({ error: "Failed to send email. Please try again later." });
  }
});

module.exports = router;
