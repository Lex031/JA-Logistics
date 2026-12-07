
import { NextResponse } from "next/server";
import transporter from "@/lib/mailer";

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      subject,
      message,
      website,
    } = body;

    // Honeypot: skjult felt til spam-bots
    if (website) {
      return NextResponse.json({ success: true });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { message: "Ugyldige oplysninger." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (
      cleanName.length < 2 ||
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      cleanSubject.length < 2 ||
      cleanSubject.length > 150 ||
      cleanMessage.length < 10 ||
      cleanMessage.length > 5000
    ) {
      return NextResponse.json(
        { message: "Please check your information." },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject);
    const safeMessage = escapeHtml(cleanMessage)
      .replace(/\r?\n/g, "<br>");

    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.CONTACT_TO,
      replyTo: cleanEmail,
      subject: `Contact form: ${cleanSubject}`,
      text: `
New message from the website

Name: ${cleanName}
E-mail: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
      `,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <style>
              body {
                font-family: Arial, sans-serif;
                color: #071224;
              }

              .container {
                max-width: 600px;
                margin: auto;
                padding: 24px;
              }

              .header {
                background: #D71920;
                color: white;
                padding: 20px;
              }

              .content {
                padding: 20px;
                background: #f5f5f5;
              }

              .message {
                padding: 15px;
                background: white;
                border-radius: 6px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>New contact message</h2>
              </div>

              <div class="content">
                <p><strong>Name:</strong> ${safeName}</p>
                <p><strong>E-mail:</strong> ${safeEmail}</p>
                <p><strong>Subject:</strong> ${safeSubject}</p>

                <h3>Message</h3>
                <div class="message">
                  ${safeMessage}
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Your message has been sent!",
    });

  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { message: "Could not send the message. Please try again later." },
      { status: 500 }
    );
  }
}
