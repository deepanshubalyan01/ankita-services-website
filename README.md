This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

### Environment Variables Setup

Create a `.env.local` file in the root directory with the following variables:

```env
# MSG91 Email API Configuration
MSG91_API_KEY=your_msg91_auth_key_here
MSG91_TEMPLATE_ID=your_template_id_here

# Email Configuration
RECIPIENT_EMAILS=email1@example.com,email2@example.com,email3@example.com
MSG91_FROM_EMAIL=noreply@yourdomain.com
```

**Configuration Details:**
- `MSG91_API_KEY`: Your MSG91 authentication key from the MSG91 dashboard
- `MSG91_TEMPLATE_ID`: The template ID of your email template in MSG91
- `RECIPIENT_EMAILS`: Comma-separated list of recipient email addresses (no spaces around commas)
- `MSG91_FROM_EMAIL`: The verified sender email address in MSG91 (optional, defaults to noreply@promanage.com)

**Email Template Variables:**
Your MSG91 email template should support these variables:
- `plan` - Selected pricing plan
- `email` - User's email address
- `name` - User's full name (firstName + lastName)
- `message` - User's message
- `contact` - User's contact number

### Running the Development Server

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
