import nodemailer from "nodemailer";

export async function POST(req) {
    try {
        const body = await req.json();
        const { name, email, phone, subject, message } = body;

        if (!name || !email || !message) {
            return Response.json({ error: "Missing required fields" }, { status: 400 });
        }

        // ✅ Configure Nodemailer
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth: {
                user: process.env.USER_EMAIL,
                pass: process.env.EMAIL_PASS,
            },
        });

        // ✅ Stylish Email Template
        const mailOptions = {
            from: process.env.USER_EMAIL,
            to: "be100xofmyself@gmail.com",
            subject: `📩 New Enquiry from ${name} — ${subject || "General Query"}`,
            html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f5f7fa; padding: 40px;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); overflow: hidden;">
            
            <div style="background: linear-gradient(135deg, #059669, #0d9488); padding: 25px 30px; color: #ffffff;">
              <h2 style="margin: 0; font-size: 24px;">New Enquiry Received</h2>
              <p style="margin: 5px 0 0; font-size: 15px; opacity: 0.9;">From P&M Global Website</p>
            </div>
            
            <div style="padding: 30px;">
              <p style="font-size: 16px; color: #111827; margin-bottom: 15px;">
                <strong style="color: #0d9488;">Dear Admin,</strong><br/>
                You’ve received a new enquiry from the website. Here are the details:
              </p>

              <div style="background-color: #f9fafb; padding: 15px 20px; border-radius: 8px; border-left: 4px solid #10b981; margin-bottom: 20px;">
                <p style="margin: 8px 0; font-size: 15px; color: #1f2937;"><strong>Name:</strong> ${name}</p>
                <p style="margin: 8px 0; font-size: 15px; color: #1f2937;"><strong>Email:</strong> <a href="mailto:${email}" style="color:#0d9488;text-decoration:none;">${email}</a></p>
                <p style="margin: 8px 0; font-size: 15px; color: #1f2937;"><strong>Phone:</strong> ${phone || "N/A"}</p>
                <p style="margin: 8px 0; font-size: 15px; color: #1f2937;"><strong>Subject:</strong> ${subject || "Not specified"}</p>
              </div>

              <div style="margin-top: 20px;">
                <h3 style="font-size: 18px; color: #0d9488; margin-bottom: 8px;">Message:</h3>
                <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; font-size: 15px; line-height: 1.6; color: #374151;">
                  ${message}
                </div>
              </div>

              <div style="text-align: center; margin: 35px 0 15px;">
                <a href="mailto:${email}" 
                   style="background: linear-gradient(135deg, #059669, #0d9488); color: #fff; text-decoration: none; padding: 10px 25px; border-radius: 6px; font-size: 15px; display: inline-block; font-weight: 600;">
                   Reply to ${name}
                </a>
              </div>
            </div>

            <div style="background-color: #f9fafb; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="font-size: 13px; color: #6b7280; margin: 0;">
                This enquiry was submitted via the <strong style="color:#0d9488;">P&M Global</strong> website.<br/>
                © ${new Date().getFullYear()} P&M Global — All rights reserved.
              </p>
            </div>

          </div>
        </div>
      `,
        };

        await transporter.sendMail(mailOptions);
        return Response.json({ success: true, message: "Email sent successfully" });

    } catch (error) {
        console.error("Error sending email:", error);
        return Response.json({ error: "Failed to send email" }, { status: 500 });
    }
}
