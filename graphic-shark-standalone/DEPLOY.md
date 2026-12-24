# Hosting

- **Publishing:** Cloudflare Workers Builds watches `main` and publishes each
  push. The result appears on the commit in GitHub as
  "Workers Builds: graphic-shark-studios".
- **Settings:** `wrangler.jsonc` in this folder. Keep the app in
  `graphic-shark-standalone/`, because the build runs from here.
- **Lockfile:** commit `package-lock.json` with any dependency change.
- **Publishing by hand:** `npm run deploy`, signed in to Cloudflare.

## Form submissions

The project and contact forms save to the D1 database `graphic-shark-leads`,
table `submissions`. No email or text alert is sent.

- In the Cloudflare dashboard: Storage & Databases, D1, `graphic-shark-leads`,
  then open `submissions`.
- From a terminal: `npm run db:leads` lists the latest 25.

If the database can't be reached, the form asks the visitor to call instead.
