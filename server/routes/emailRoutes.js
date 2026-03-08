const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

router.post('/send-otp', async (req, res) => {

    const { email, name, orderId, otp } = req.body;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const mailOptions = {
        from: `"SIRA Store" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Your SIRA Delivery OTP",
        html: `
<div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:30px;">
  
  <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.05);">
    
    <!-- HEADER -->
    <div style="background:#2c3e50; color:#fff; padding:25px; text-align:center;">
      <h1 style="margin:0; letter-spacing:2px;">SIRA</h1>
      <p style="margin:5px 0 0 0; font-size:13px;">Premium Women's Footwear</p>
    </div>

    <!-- BODY -->
    <div style="padding:30px; color:#333;">
      
      <h3>Hello ${name},</h3>

      <p>Your order is now <b>Out for Delivery</b>.  
      Please share the OTP below with the delivery partner to receive your order.</p>

      <div style="text-align:center; margin:30px 0;">
        <p style="margin-bottom:10px;">Your Delivery OTP</p>
        <div style="font-size:32px; letter-spacing:8px; font-weight:bold; background:#f2f4f6; padding:15px; display:inline-block; border-radius:8px;">
          ${otp}
        </div>
      </div>

      <p><b>Order ID:</b> ${orderId}</p>
      <p><b>Delivery Time:</b> 10:00 AM - 6:00 PM</p>

      <p style="margin-top:25px;">
      If you did not request this OTP, please ignore this email.
      </p>

    </div>

    <!-- FOOTER -->
    <div style="background:#f7f7f7; padding:20px; text-align:center; font-size:12px; color:#777;">
      
      <p style="margin:5px 0;"><b>SIRA</b></p>
      <p style="margin:5px 0;">Elegant Footwear for the Modern Woman</p>
      
      <p style="margin:10px 0;">
        Ahmedabad, Gujarat, India
      </p>

      <p style="margin-top:15px;">
        © ${new Date().getFullYear()} SIRA. All rights reserved.
      </p>

    </div>

  </div>

</div>
`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: "OTP sent successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Email send failed" });
    }

});

module.exports = router;