# iEscrow Website

A responsive Next.js prototype for documenting buyer/seller agreements, tracking demo milestones, and displaying a dispute workflow.

## Important scope and safety note

This repository is still a **front-end prototype**, not a production escrow or payment service. Deal records are saved in browser `localStorage`; currency selection and seller contact details are display/demo features only. There is no authentication, server persistence, email notification, payment processing, fund custody, refund, or payout. Admin analytics are not implemented or access-controlled.

Do not use this prototype to accept real users' money or represent that funds are held or protected. Before a real launch, get legal/compliance advice for the intended markets and use an appropriate regulated payment/escrow provider.

## Notification setup (future backend stage)

The intended notification recipient is `quanstechmacsolutions@gmail.com`. This address is not currently used by a server because no email provider or verified sender is configured. Do not expose an email-service API key in `NEXT_PUBLIC_*` variables or browser code.

When the real backend is implemented, the notification service will send new-sign-up and deal-submission alerts to this verified recipient from a server-side route. Vercel environment variables and the email provider's secrets must remain private.

## Current features

- Responsive landing page and navigation
- Demo dashboard with seeded agreement records
- Create agreement form with seller email, Ghana-format seller phone, and currency selection
- Currency names/codes from the browser's `Intl` currency data, with GHS selected by default
- Agreement detail page and local-only status controls
- Demo dispute queue and informational admin placeholder
- PostgreSQL Prisma schema groundwork (not connected to the UI)

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. No database or payment credentials are required for the front-end prototype.

## Planned backend stages

1. Select the auth and database provider; add account signup/sign-in and roles.
2. Move agreements and disputes from browser storage to authenticated server-side database operations.
3. Add protected admin analytics and an audit log.
4. Configure a server-side email provider and verified notification address for new deal submissions. Keep API keys in Vercel Environment Variables, not source code.
5. Select and verify a suitably licensed payment/escrow provider for Ghana and international markets before accepting money.

The currency selector is for recording the agreed denomination only. It does not convert currency or indicate that the app can accept payments in that currency.
