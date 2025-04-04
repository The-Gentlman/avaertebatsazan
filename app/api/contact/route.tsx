/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { smtpEmail, transporter } from "@/lib/nodemailer";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;
    const phone = formData.get('phone') as string | null;
    const companyName = formData.get('companyName') as string | null;
    const emailHtml = `
      <div style="direction: rtl; font-family: 'Tahoma', sans-serif; font-size: 14px; color: #333; line-height: 1.8; padding: 20px; background-color: #f9f9f9;">
        <h2 style="color: #0a0a23;">ایمیل جدید از طریق سایت آوا ارتباط سازان</h2>
        <hr style="border: none; border-top: 1px solid #ccc; margin: 20px 0;" />
    
        <p><strong>نام:</strong> ${name}</p>
        <p><strong>ایمیل:</strong> ${email}</p>
        ${phone ? `<p><strong>شماره تلفن:</strong> ${phone}</p>` : ''}
        ${companyName ? `<p><strong>شرکت:</strong> ${companyName}</p>` : ''}
    
        <hr style="border: none; border-top: 1px dashed #aaa; margin: 20px 0;" />
    
        <p><strong>پیام:</strong></p>
        <div style="background: #fff; border: 1px solid #ddd; padding: 15px; border-radius: 5px;">
          ${message.replace(/\n/g, "<br />")}
        </div>
      </div>
  `;


    const options = {
      from: smtpEmail,
      to: smtpEmail,
      subject: "ایمیل دریافتی برای شرکت آوا ارتباط سازان",
      html: emailHtml
    };
    const response = await transporter.sendMail(options);

    return NextResponse.json(
      { success: true, message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error: any) {

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email",
        error: error.message || String(error)
      },
      { status: 500 }
    );
  }
}