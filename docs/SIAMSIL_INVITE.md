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
| S3-compatible storage | Photos. The bucket must allow public reading, and uploads (`PUT`) from `https://invite.siamsil.org` in its CORS settings. |
| Resend account | Reply confirmations and the contact form. Verify `siamsil.org` there first. |

## 2. DNS

Add an `A` record named `invite` that points to the server, next to the other siamsil.org records.

## 3. Coolify

Create a new application from this repository with the `Dockerfile` build pack, port `3000` and the
domain `https://invite.siamsil.org`.

Set these as **build and runtime** variables, because they become part of the built pages:

```
NEXT_PUBLIC_BRAND=siamsil
NEXT_PUBLIC_APP_URL=https://invite.siamsil.org
S3_ENDPOINT=...
S3_BUCKET=siamsil-invite
S3_PUBLIC_URL=...
S3_FORCE_PATH_STYLE=true or false, as the storage company says
```

Set these as **runtime only** variables. Enter secrets in Coolify, never in this repository:

```
DATABASE_URL, REDIS_URL
BETTER_AUTH_URL=https://invite.siamsil.org
BETTER_AUTH_SECRET          openssl rand -base64 32
QR_SIGNING_SECRET           openssl rand -hex 32  (never change it later: it signs the guests' QR codes)
S3_REGION, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY
RESEND_API_KEY
RESEND_FROM_EMAIL="Siamsil Invite <info@siamsil.org>"
CONTACT_INBOX_EMAIL=info@siamsil.org
```

Leave the Stripe variables empty. The Google button appears only when both Google variables are set.

## 4. Prepare the database

Run this once before the first start, and again when a new migration is merged. It creates the
tables, event types, colors and sample invitations. It is safe to run twice.

```bash
docker build --target setup -t siamsil-invite-setup --build-arg NEXT_PUBLIC_BRAND=siamsil .
docker run --rm --network <the Coolify network> -e DATABASE_URL -e NEXT_PUBLIC_BRAND=siamsil siamsil-invite-setup
```

## 5. Check before telling anyone

1. Create an account, make an event, add a photo and publish it.
2. Open the link on a phone and reply. Check that the confirmation email arrives.
3. Send a message through the contact form and check that it arrives.
4. Check that the map shows, and scan a guest's QR code at `/checkin`.
5. Restore a database backup somewhere else once, to prove it works.

## Known gaps

- There is no "forgot password" page. A host who forgets it cannot get back in without a change in the database.
- Email addresses are not confirmed at sign-up.
- Deleting an event does not delete its photo files from storage.
- The privacy policy and terms are drafts for a lawyer to review.
