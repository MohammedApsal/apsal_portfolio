# Apsal Automation

Mohammed Apsal M’s portfolio includes four collaborative websites and six automation projects. This is a local redesign of the Cloudflare portfolio.

## Start a local preview

Use a fresh copy of the source archive with Node.js 24 and npm. In the extracted project directory run

```powershell
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1 --port 4192 --strictPort
```

Open [the local preview](http://127.0.0.1:4192/). The [project index](http://127.0.0.1:4192/projects) filters websites and automation work. The [HR Leave Assistant](http://127.0.0.1:4192/projects/hr-leave) uses fictional data in a browser-only example. Keep private workflow exports and employee records out of the portfolio.

## Edit content

- Change the collaborative website descriptions and URLs in `src/lib/websites.ts`. Their project images are in `public/websites`.
- Change the automation case studies in `src/lib/projects.ts`. Update `public/sitemap.xml` if you add or rename a project.
- Update the résumé in `public/resume.pdf`, contact details in `src/lib/portfolio-contact.ts`, and the assistant’s answers in `src/lib/ai`.
- Edit the skills and experience in `src/components/site/background.tsx` and the styling in `src/portfolio-design.css`.

## Local checks

```powershell
node --test tests/*.test.mjs
npm.cmd run build
node tests/build-smoke.mjs
```

The smoke test reads local build output using the default preset. To build the Cloudflare version locally, run

```powershell
$env:NITRO_PRESET = "cloudflare-module"
npm.cmd run build
```

These commands do not publish the site. Keep credentials in the deployment environment. The built-in FAQ works without a Gemini key. Custom replies and live enquiry delivery require the existing production integrations. The enquiry form keeps the Apps Script service categories compatible with the current backend. E-commerce uses Website Development and mobile apps use Not Sure Yet, with the requested service at the start of the description in both cases.
