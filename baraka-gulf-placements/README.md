# Baraka Gulf Placements

A separate Next.js website stored inside the Doshin repository under `baraka-gulf-placements/` on branch `baraka-gulf-placements`. The existing Doshin main branch is not changed by this project.

## Deploy to Vercel
1. Import the GitHub repository `Collins-254-dev/Doshin` into Vercel.
2. Select branch `baraka-gulf-placements`.
3. Set **Root Directory** to `baraka-gulf-placements`.
4. Framework preset: Next.js. Build command: `npm run build`.
5. Add environment variable `NEXT_PUBLIC_WHATSAPP_NUMBER` with the business WhatsApp number in international digits only (example format: 2547XXXXXXXX; do not include + or spaces).
6. Deploy.

## Important launch checklist
- Replace/configure the real business WhatsApp number.
- Add only verified legal business name, address, contact details and recruitment licence/registration information. Do not claim accreditation unless current and independently verified.
- Verify every vacancy and employer before advertising it. The job categories on the homepage are illustrative, not live vacancies.
- Confirm current Kenyan recruitment law and fee rules with the relevant authorities. The site intentionally does not publish fees or accept payments.
- Add a privacy notice and secure backend before collecting or storing applications. The current enquiry form opens WhatsApp only when the number is configured; otherwise it clearly reports that nothing was sent or stored.
- Never ask candidates to submit ID/passport scans through this form.

## Local development
```bash
npm install
npm run dev
```
