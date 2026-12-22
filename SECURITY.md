# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in MERN CRM, please report it
responsibly. **Do not open a public GitHub issue for security problems.**

- **Email:** zainabbasllc2@gmail.com
- **Subject prefix:** `[SECURITY] MERN-CRM`
- Include steps to reproduce, impact, and (if possible) a suggested fix.

You can expect an initial response within **72 hours**. We will keep you
updated as the issue is triaged and fixed.

## Security Best Practices

When self-hosting or deploying MERN CRM, make sure to:

- Use a strong, unique `JWT_SECRET` (minimum 32 random characters).
- Use a production MongoDB instance (Atlas) with network access restricted.
- Set `NODE_ENV=production` and serve both frontend and API over HTTPS.
- Configure the exact frontend origin in the CORS allowlist.
- Never commit `.env` files, tokens, or database credentials.
- Enable rate limiting on authentication endpoints.
- Keep dependencies up to date (`npm audit` / Dependabot).