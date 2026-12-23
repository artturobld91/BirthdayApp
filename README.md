# Birthday App (Next.js)

A personalized birthday celebration web app built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Personalized Landing Hero with Photo Frame**: Dedicated portrait frame for the birthday person (plus an instant "Preview Photo" button to test local images).
- **Mexico City Dining Picker**: Curated Mexico City restaurants with neighborhood filters (`Roma Norte`, `Condesa`, `Polanco`, `Centro Histórico`, `Coyoacán`) plus a custom CDMX restaurant input.
- **3-Choice Gift Selector**: Three selectable gift cards with custom visuals and descriptions.
- **Afternoon Activity Planner**: Free-text input for the birthday person to specify their afternoon activity, preferred time selector, and quick-pick CDMX inspiration ideas.
- **Photo Collage Gallery**: Editorial polaroid-style photo collage with a full-screen lightbox viewer and keyboard navigation.
- **Email Notification (`/api/notify`)**: Sends a formatted HTML & plain-text summary email of all selections to a preconfigured email address via SMTP (Nodemailer). Includes an automatic preview mode when SMTP credentials are not yet configured.

## Personalizing the App

1. **Edit Name, Greeting, Gifts, Restaurants, and Photos**:
   Open `src/config/birthday.ts` and update `BIRTHDAY_CONFIG`:
   - `personName`, `fullName`, `heroHeadline`, `heroSubheadline`
   - `heroPhoto.src` (drop your real photo in `public/images/`)
   - `gifts` (3 choices)
   - `restaurants` (Mexico City spots)
   - `collagePhotos` (drop your photos in `public/images/` and update captions/dates)

2. **Configure the Preconfigured Notification Email**:
   Copy `.env.example` to `.env.local` and set your recipient email and SMTP credentials (for example, a Gmail address + Google App Password):

   ```bash
   cp .env.example .env.local
   ```

   ```env
   NOTIFICATION_EMAIL=recipient@example.com
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=sender@gmail.com
   SMTP_PASS=your-16-char-app-password
   SMTP_FROM="Birthday Concierge <sender@gmail.com>"
   ```

## Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
# BirthdayApp
