import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { services, name, phone, email, address, description } = body

    if (!services || !name || !phone || !email || !address || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if RESEND_API_KEY is configured
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service not configured. Please add RESEND_API_KEY to environment variables.' },
        { status: 500 }
      )
    }

    // Send email using Resend
    const resend = new Resend(process.env.RESEND_API_KEY)
    const result = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'apl.fencing@gmail.com',
      subject: `New Fence & Deck Request from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4b2e1e;">New Request Submission</h2>
          
          <div style="background: #f4f1ec; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #4b2e1e; margin-top: 0;">Request Details</h3>
            
            <p><strong>Services Requested:</strong> ${services.join(', ')}</p>
            
            <h3 style="color: #4b2e1e;">Customer Information</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Property Address:</strong> ${address}</p>
            
            <h3 style="color: #4b2e1e;">Project Description</h3>
            <p style="line-height: 1.6; white-space: pre-wrap;">${description}</p>
            
            <p style="color: #888; font-size: 12px; margin-top: 30px;">
              Submitted on ${new Date().toLocaleString()}
            </p>
          </div>
        </div>
      `,
    })

    if (result.error) {
      console.error('Email send error:', result.error)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, message: 'Request submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
