import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, contact, message, plan } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !contact || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Get environment variables
    const msg91ApiKey = process.env.MSG91_API_KEY;
    const msg91TemplateId = process.env.MSG91_TEMPLATE_ID;
    const recipientEmails = process.env.RECIPIENT_EMAILS;

    if (!msg91ApiKey || !msg91TemplateId || !recipientEmails) {
      console.error('Missing environment variables:', {
        hasApiKey: !!msg91ApiKey,
        hasTemplateId: !!msg91TemplateId,
        hasRecipientEmails: !!recipientEmails
      });
      return NextResponse.json(
        { error: 'Server configuration error. Please contact the administrator.' },
        { status: 500 }
      );
    }

    // Parse comma-separated emails
    const emailList = recipientEmails
      .split(',')
      .map(email => email.trim())
      .filter(email => email.length > 0);

    if (emailList.length === 0) {
      return NextResponse.json(
        { error: 'No recipient emails configured' },
        { status: 500 }
      );
    }

    // Prepare email variables
    const name = `${firstName} ${lastName}`;
    const emailVariables = {
      plan: plan || 'Not specified',
      email: email,
      name: name,
      message: message,
      contact: contact
    };

    // Send emails to all recipients
    const emailPromises = emailList.map(async (recipientEmail) => {
      try {
        // MSG91 Email API format
        const response = await fetch('https://control.msg91.com/api/v5/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'authkey': msg91ApiKey
          },
          body: JSON.stringify({
            to: [
              {
                email: recipientEmail,
                name: 'ProManage Team'
              }
            ],
            from: {
              email: process.env.MSG91_FROM_EMAIL || 'noreply@promanage.com',
              name: 'ProManage Contact Form'
            },
            template_id: msg91TemplateId,
            variables: {
              plan: emailVariables.plan,
              email: emailVariables.email,
              name: emailVariables.name,
              message: emailVariables.message,
              contact: emailVariables.contact
            }
          })
        });

        const data = await response.json();

        if (!response.ok) {
          console.error(`Failed to send email to ${recipientEmail}:`, data);
          throw new Error(data.message || 'Failed to send email');
        }

        return { success: true, recipient: recipientEmail };
      } catch (error) {
        console.error(`Error sending email to ${recipientEmail}:`, error);
        return { success: false, recipient: recipientEmail, error: error.message };
      }
    });

    // Wait for all emails to be sent
    const results = await Promise.all(emailPromises);
    const successfulEmails = results.filter(r => r.success);
    const failedEmails = results.filter(r => !r.success);

    if (successfulEmails.length === 0) {
      return NextResponse.json(
        { error: 'Failed to send emails. Please try again later.' },
        { status: 500 }
      );
    }

    // Return success even if some emails failed (at least one succeeded)
    return NextResponse.json({
      success: true,
      message: 'Message sent successfully',
      sentTo: successfulEmails.length,
      totalRecipients: emailList.length,
      failed: failedEmails.length > 0 ? failedEmails : undefined
    }, { status: 200 });

  } catch (error) {
    console.error('Error in contact API route:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}

