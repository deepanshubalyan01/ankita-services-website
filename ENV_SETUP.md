# Environment Variables Setup

Create a `.env.local` file in the root directory with the following variables:

```env
# MSG91 Email API Configuration
MSG91_API_KEY=your_msg91_auth_key_here
MSG91_TEMPLATE_ID=your_template_id_here

# Email Configuration
RECIPIENT_EMAILS=email1@example.com,email2@example.com,email3@example.com
MSG91_FROM_EMAIL=noreply@yourdomain.com
```

## Configuration Details

### MSG91_API_KEY
Your MSG91 authentication key from the MSG91 dashboard.
- Obtain from: MSG91 Dashboard > Settings > API Key

### MSG91_TEMPLATE_ID
The template ID of your email template in MSG91.
- Create a template in MSG91 dashboard
- Use the template ID assigned to it

### RECIPIENT_EMAILS
Comma-separated list of recipient email addresses.
- Multiple emails should be separated by commas (no spaces)
- Example: `email1@example.com,email2@example.com,email3@example.com`

### MSG91_FROM_EMAIL (Optional)
The verified sender email address in MSG91.
- Defaults to `noreply@promanage.com` if not provided
- Must be a verified domain in MSG91

## Email Template Variables

Your MSG91 email template should support these variables:

- `{{plan}}` - Selected pricing plan (e.g., "Starter - $99/month")
- `{{email}}` - User's email address
- `{{name}}` - User's full name (firstName + lastName)
- `{{message}}` - User's message content
- `{{contact}}` - User's contact number

## Example Template Variables Usage

In your MSG91 email template, you can use variables like:

```
Hi Team,

You have a new contact form submission:

Plan: {{plan}}
Name: {{name}}
Email: {{email}}
Contact: {{contact}}

Message:
{{message}}

Best regards,
ProManage Contact Form
```

