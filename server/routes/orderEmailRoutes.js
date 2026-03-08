const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

router.post('/send-order-bill', async (req, res) => {

    const { email, name, orderId, items, total, address, phone } = req.body;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const itemRows = items.map(item =>
        `<tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>₹${item.price}</td>
        </tr>`
    ).join("");

    const mailOptions = {
        from: `"SIRA Store" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Your SIRA Order Invoice - ${orderId}`,
        html: `
<div style="font-family:Arial, Helvetica, sans-serif;background:#f4f6f8;padding:30px;">
  
  <div style="max-width:700px;margin:auto;background:#ffffff;border-radius:10px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,0.05);">

    <!-- HEADER -->
    <div style="background:#2c3e50;color:white;padding:25px;text-align:center;">
      <h1 style="margin:0;letter-spacing:2px;">SIRA</h1>
      <p style="margin:5px 0;font-size:13px;">Premium Women's Footwear</p>
    </div>

    <!-- BILL INFO -->
    <div style="padding:25px;">
      
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;">
        
        <div>
          <h3 style="margin-bottom:5px;">Invoice</h3>
          <p style="margin:3px 0;color:#555;">Order ID: <b>${orderId}</b></p>
          <p style="margin:3px 0;color:#555;">Date: ${new Date().toLocaleDateString()}</p>
        </div>

        <div style="text-align:right;">
          <h3 style="margin-bottom:5px;">Billing To</h3>
          <p style="margin:3px 0;">${name}</p>
          <p style="margin:3px 0;">${phone}</p>
          <p style="margin:3px 0;">${address}</p>
        </div>

      </div>

      <hr style="margin:20px 0;border:none;border-top:1px solid #eee;"/>

      <!-- ORDER TABLE -->
      <h3 style="margin-bottom:15px;">Order Details</h3>

      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr style="background:#2c3e50;color:white;">
            <th style="padding:12px;text-align:left;">Product</th>
            <th style="padding:12px;text-align:center;">Qty</th>
            <th style="padding:12px;text-align:right;">Price</th>
          </tr>
        </thead>

        <tbody>
          ${itemRows}
        </tbody>
      </table>

      <!-- TOTAL -->
      <div style="margin-top:20px;text-align:right;">
        <p style="font-size:16px;margin:5px 0;">
          <b>Total Paid:</b> ₹${total}
        </p>
      </div>

      <hr style="margin:25px 0;border:none;border-top:1px solid #eee;"/>

      <!-- THANK YOU -->
      <div style="text-align:center;">
        <p style="font-size:15px;">Thank you for shopping with <b>SIRA</b> 👟</p>
        <p style="font-size:13px;color:#666;">We hope you enjoy your new footwear.</p>
      </div>

    </div>

    <!-- FOOTER -->
    <div style="background:#f7f7f7;padding:20px;text-align:center;font-size:12px;color:#777;">
      <p style="margin:5px 0;"><b>SIRA Footwear</b></p>
      <p style="margin:5px 0;">Ahmedabad, Gujarat, India</p>
      <p style="margin:5px 0;">support@sira.com</p>
      <p style="margin-top:10px;">© ${new Date().getFullYear()} SIRA. All rights reserved.</p>
    </div>

  </div>

</div>
`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false });
    }

});

module.exports = router;