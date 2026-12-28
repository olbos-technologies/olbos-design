# Siamsil Invite: putting it on invite.siamsil.org

Siamsil Invite and OLBOS DESIGN are built from the same code. `NEXT_PUBLIC_BRAND=siamsil` builds
Siamsil Invite. Without it the build is OLBOS DESIGN, exactly as before.

Siamsil Invite shows no prices, billing page or customer quotes. Pricing is the founder's decision.
The switches are in `src/lib/brand.ts`.

## 1. What it needs

Give it its own copies of these. Do not share them with the live Siamsil Literature or restaurant services.

| Need | Why |
|---|---|
| PostgreSQL 16 | Accounts, events, guests and replies. Turn on daily backups. |
| Redis 7 | Limits repeated requests. Replies fail if it is down. |
| S3-compatible storage | Photos. The bucket must allow public reading, and uploads (`PUT`) from `https://invite.siamsil.org` in its CORS settings. The access key needs to read, write, list and delete in this bucket only. |
| Resend account | Password resets, reply confirmations and the contact form. Verify `siamsil.org` there first. |

## 2. DNS

In Cloudflare, add an `A` record named `invite` with the same IPv4 address as `siamsil.org`, set to
**DNS only** (grey cloud) so Coolify can get its certificate.

## 3. Photo storage (Cloudflare R2)

1. Create a **new** bucket named `siamsil-invite`. Never use the bucket that holds the private language
   data: everything in this one is public.
2. Under the bucket's settings, connect the custom domain `photos.siamsil.org`.
3. Add this CORS policy:

```json
[
  {
    "AllowedOrigins": ["https://invite.siamsil.org"],
    "AllowedMethods": ["PUT"],
    "AllowedHeaders": ["content-type"],
    "MaxAgeSeconds": 3600
  }
]
```

4. Create an API token with **Object Read & Write** for this bucket only. Put its two keys straight into
   Coolify.

## 4. Coolify

Create a PostgreSQL 16 database and a Redis database for this app. Leave both private and copy their
**internal** addresses. Turn on scheduled backups for PostgreSQL.

Create a new application from this repository with the `Dockerfile` build pack, port `3000` and the
domain `https://invite.siamsil.org`.

Set these as **build and runtime** variables, because they become part of the built pages:

```
NEXT_PUBLIC_BRAND=siamsil
NEXT_PUBLIC_APP_URL=https://invite.siamsil.org
S3_ENDPOINT=https://<account id>.r2.cloudflarestorage.com
S3_BUCKET=siamsil-invite
S3_PUBLIC_URL=https://photos.siamsil.org
S3_FORCE_PATH_STYLE=true
```

Set these as **runtime only** variables. Enter secrets in Coolify, never in this repository:

```
DATABASE_URL, REDIS_URL
BETTER_AUTH_URL=https://invite.siamsil.org
BETTER_AUTH_SECRET          openssl rand -base64 32
QR_SIGNING_SECRET           openssl rand -hex 32  (never change it later: it signs the guests' QR codes)
S3_REGION=auto
S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY
RESEND_API_KEY
RESEND_FROM_EMAIL="Siamsil Invite <info@siamsil.org>"
CONTACT_INBOX_EMAIL=info@siamsil.org
```

Leave the Stripe variables empty. The Google button appears only when both Google variables are set.

## 5. Prepare the database

Run this once before the first start, and again when a new migration is merged. It creates the
tables, event types, colors and sample invitations. It is safe to run twice. Run it in a terminal on the
server. The second line waits for the internal PostgreSQL address and does not show or save it.

```bash
docker build --target setup -t siamsil-invite-setup --build-arg NEXT_PUBLIC_BRAND=siamsil https://github.com/olbos-technologies/olbos-design.git#main
```

```bash
read -rs DATABASE_URL && export DATABASE_URL
```

```bash
docker run --rm --network coolify -e DATABASE_URL -e NEXT_PUBLIC_BRAND=siamsil siamsil-invite-setup
```

`coolify` is the usual network name. If the database is on another one, use that name.

## 6. Check before telling anyone

1. Create an account, make an event, add a photo and publish it. Delete a test event and check that its photo address stops working.
2. Open the link on a phone and reply. Check that the confirmation email arrives.
3. Sign out, choose "Forgot password?" and check that the reset email arrives and works.
4. Send a message through the contact form and check that it arrives.
5. Check that the map shows, and scan a guest's QR code at `/checkin`.
6. Restore a database backup somewhere else once, to prove it works.

## Known gaps

- Email addresses are not confirmed at sign-up.
- A photo removed from an invitation is deleted when the invitation is saved. A photo uploaded but never
  saved stays until its event is deleted.
- The privacy policy and terms are drafts for a lawyer to review.
