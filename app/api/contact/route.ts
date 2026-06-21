import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(20),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { fullName, email, subject, message } = schema.parse(body)

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.warn('RESEND_API_KEY not set — contact form submission logged but not sent.')
      console.log({ fullName, email, subject, message })
      return NextResponse.json({ success: true, dryRun: true })
    }

    const resend = new Resend(apiKey)
    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: 'chandrauday222333@gmail.com',
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      html:
        '<div>' +
        `<p><strong>From:</strong> ${fullName}</p>` +
        `<p><strong>Email:</strong> ${email}</p>` +
        `<p><strong>Subject:</strong> ${subject}</p>` +
        '<p><strong>Message:</strong></p>' +
        `<p>${message.replace(/\n/g, '<br>')}</p>` +
        '</div>',
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
