# DANSales Website

A responsive Next.js website for DANSales, a new and used vehicle sales business in Kigali, Rwanda.

**Brand line:** Connect. Buy. Grow.

## Requirements

- Node.js (LTS recommended)
- npm

## Run locally

\`\`\`bash
npm install
cp .env.example .env.local
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000).

For Windows PowerShell, use \`npm.cmd\` if script execution policy blocks \`npm\`:

\`\`\`powershell
npm.cmd install
Copy-Item .env.example .env.local
npm.cmd run dev
\`\`\`

Add the Supabase project URL and publishable key to \`.env.local\`. Never put a Supabase service-role or secret key in this website repository.

## Production build

\`\`\`bash
npm run build
npm start
\`\`\`

Render settings:

- Build command: \`npm install && npm run build\`
- Start command: \`npm start\`
- Environment variables: \`SUPABASE_URL\` and \`SUPABASE_PUBLISHABLE_KEY\`

## Supabase backend

The DANSales Supabase project stores the following:

- \`public.vehicles\` — vehicle listings, prices, specifications, image URLs, availability and publishing status.
- \`public.enquiries\` — customer enquiries submitted through the website.
- Storage bucket \`vehicle-images\` — public vehicle image delivery; uploads and management are restricted to authenticated admin users.

Row Level Security is enabled on both database tables. Public visitors can only read published and available vehicles and submit enquiries. Only authenticated users with \`app_metadata.role = admin\` can manage vehicle inventory or read/update enquiries.

### Create the first administrator

1. In Supabase, open **Authentication → Users** and create the administrator account.
2. In **SQL Editor**, assign the admin role to that account by running the following query with the administrator's email:

\`\`\`sql
update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'ADMIN_EMAIL';
\`\`\`

3. Sign out and sign in again so the updated role appears in the authentication token.

Do not assign the administrator role through editable user metadata.

### Add vehicle inventory

In Supabase, open **Table Editor → vehicles** and add a row. Set \`is_published\` to \`true\` and \`status\` to \`available\` when the listing is ready to appear on the website. Upload photos to the \`vehicle-images\` Storage bucket and paste their public URLs into the \`image_urls\` array.

The homepage automatically displays published, available vehicles. Enquiries submitted through the website are saved in the \`enquiries\` table.

## Main project files

- \`app/page.tsx\` — homepage and sections
- \`app/components/HeroSlider.tsx\` — rotating hero slideshow
- \`app/components/VehicleEnquiryForm.tsx\` — customer enquiry form
- \`app/components/VehicleInventory.tsx\` — live Supabase vehicle listings
- \`app/api/enquiries/route.ts\` — validated enquiry API
- \`lib/supabase/rest.ts\` — server-side Supabase REST configuration
- \`app/layout.tsx\` — site metadata and root layout
- \`app/globals.css\` — global styles
- \`public/\` — DANSales logo and slideshow photos

## Business contact details

- Phone / WhatsApp: +250 791 831 378
- Location: KK 6 Ave, Kigali, Rwanda
- Opening hours: Monday–Saturday, 8:00 AM–6:00 PM

## Notes

Generated build output and installed dependencies are intentionally excluded from Git. Install dependencies with \`npm install\` after cloning the repository.

## MISMA website widget

The MISMA widget is loaded globally from `app/layout.tsx` using Next.js Script with the `afterInteractive` strategy, so it is available across all routes. Its site key and Supabase Edge Function endpoint are configured on that global script element.
