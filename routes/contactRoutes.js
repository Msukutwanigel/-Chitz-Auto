const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  try {
    const emailContent = [
      `To: msukutwanigel@gmail.com`,
      `Reply-To: ${email}`,
      `Subject: New Contact Form Message from ${name}`,
      `MIME-Version: 1.0`,
      `Content-Type: text/html; charset=utf-8`,
      ``,
      `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">`,
      `<h2>New Contact Form Submission</h2>`,
      `<p><strong>Name:</strong> ${name}</p>`,
      `<p><strong>Email:</strong> ${email}</p>`,
      `<p><strong>Message:</strong></p>`,
      `<p style="background: #f5f5f5; padding: 12px; border-radius: 6px; white-space: pre-wrap;">${message}</p>`,
      `</div>`,
    ].join("\r\n");

    const encodedEmail = Buffer.from(emailContent)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    const response = await fetch(
      "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GMAIL_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ raw: encodedEmail }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gmail API error:", data);
      return res.status(500).json({ error: "Failed to send message. Please try again." });
    }

    return res.status(200).json({
      success: true,
      message: "Message sent successfully!",
      id: data.id,
    });
  } catch (err) {
    console.error("Contact route error:", err);
    return res.status(500).json({ error: "Server error. Please try again later." });
  }
});

module.exports = router;