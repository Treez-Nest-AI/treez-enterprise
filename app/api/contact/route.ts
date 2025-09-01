import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json()
    
    // Validate required fields
    if (!name || !email || !message) {
      return new Response(JSON.stringify({ 
        ok: false, 
        error: "All fields are required" 
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'Treez Enterprise Contact Form <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL || 'your-email@example.com'],
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #059669; border-bottom: 2px solid #059669; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
          </div>
          
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h3 style="color: #374151; margin-top: 0;">Message</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
            <p>This message was sent from the Treez Enterprise contact form.</p>
            <p>Reply directly to this email to respond to ${name}.</p>
          </div>
        </div>
      `,
      replyTo: email, // This allows you to reply directly to the person who submitted the form
    })

    if (error) {
      console.error('Resend error:', error)
      return new Response(JSON.stringify({ 
        ok: false, 
        error: "Failed to send email" 
      }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      })
    }

    console.log('Email sent successfully:', data)
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  } catch (e) {
    console.error('Contact form error:', e)
    return new Response(JSON.stringify({ 
      ok: false, 
      error: "Something went wrong" 
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
