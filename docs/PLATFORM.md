# Platform roadmap (post v0.01)

## v0.01 (now)
- Static site + `flock.js` local profile/waitlist/events
- `media.json` driven video/audio with CDN fallbacks
- Member modal (email + handle)

## v0.02 — Identity & payments
| Integration | Purpose |
|-------------|---------|
| **Dynamic.xyz** | Wallet + email login, session JWT |
| **Whop** | Membership tiers, gated Discord/shop |
| **Stripe** | Card checkout, subscriptions, merch |
| **Cash App** | Tips / P2P (Cash App Pay when ready) |

## Data model (API target)

```ts
User {
  id, email, handle, walletAddresses[],
  points, tier,
  createdAt, updatedAt
}
DigitalAsset { id, userId, type, metadata, chain }
PhysicalAsset { id, userId, sku, shipmentStatus }
Purchase { id, userId, provider: 'stripe'|'whop'|'cashapp', amount, items[] }
Comment { id, authorId, targetType, targetId, body, createdAt }
Connection { id, userId, connectedUserId, status }
```

## Events (from `flock.js` today → analytics later)
- `page_view`, `waitlist_join`, `profile_updated`, `member_modal_open`

Replace `localStorage` with your API; keep event names stable for migration.
