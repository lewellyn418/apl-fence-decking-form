import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { services, name, phone, email, address, description } = body

    // Validate required fields
    if (!services || !name || !phone || !email || !address || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create email content
    const emailContent = `
Fence & Decking Request Submission

Services Requested: ${Array.isArray(services) ? services.join(', ') : services}
Name: ${name}
Phone: ${phone}
Email: ${email}
Address: ${address}

Project Description:
${description}

---
Submitted at: ${new Date().toLocaleString()}
    `.trim()

    // Create a test transporter (using Ethereal for testing, or Gmail with app password)
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASSWORD,
      },
    })

    // Send email
    const mailOptions = {
      from: process.env.GMAIL_USER || 'noreply@fenceanddeck.com',
      to: 'apl.fencing@gmail.com',
      subject: `New Fence & Decking Request from ${name}`,
      text: emailContent,
      replyTo: email,
    }

    const info = await transporter.sendMail(mailOptions)

    console.log('[v0] Email sent:', info.response)

    return NextResponse.json(
      { success: true, message: 'Request submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[v0] Email submission error:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
