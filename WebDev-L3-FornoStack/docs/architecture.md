# FornoStack architecture

Phase 1 implements the React status page, Vite proxy, Express health endpoints and optional MongoDB ping. The following design guides future work.

```mermaid
flowchart LR
  C[Customer dashboard] --> API[Express API]
  A[Admin dashboard] --> API
  API --> DB[(MongoDB)]
  API --> R[Razorpay test mode]
  API --> M[Email service]
  J[Scheduled inventory check] --> DB
  J --> M
```

## Proposed boundaries

| Module | API or trigger | Responsibility |
| --- | --- | --- |
| Accounts | POST /api/auth/register, /verify, /login, /forgot, /reset under /api/auth | Validate input, hash passwords, expire single-use tokens, issue JWTs |
| Admin | POST /api/admin/login | Authenticate separately provisioned staff and check role on every admin route |
| Menu | GET /api/menu | Return varieties and in-stock ingredient options |
| Checkout | POST /api/orders and POST /api/payments/verify | Reprice selections, create a pending order, verify payment and confirm once |
| Tracking | GET /api/orders/:id | Check ownership and poll every five seconds until delivery dispatch |
| Operations | GET /api/admin/orders, PATCH /api/admin/orders/:id, GET and PATCH /api/admin/inventory/:id | Enforce status transitions and validate stock edits |
| Alerts | Scheduled job | Email once per low-stock episode and reset after replenishment |

## MongoDB collections

- **users** — unique normalized email, password hash, verified timestamp and role. Store expiring verification and reset token hashes separately.
- **ingredients** — category, name, unit price in paise, quantity, threshold and alert state.
- **pizzas** — menu name, ingredient IDs and availability.
- **orders** — owner ID, ingredient quantities, price snapshot, total in paise, payment state, provider IDs and timestamped fulfilment history. Use a unique partial index for populated payment IDs.

## Checkout consistency

1. Recalculate the total from the database and create a pending order. Keep the provider secret on the server.
2. Verify the checkout signature, order reference, amount, currency and captured payment state. Reject mismatches.
3. Use a MongoDB transaction on a replica set or Atlas. Claim the pending order once, conditionally decrement each ingredient only if enough remains and record Order Received. Duplicate callbacks return the existing result.
4. If stock runs out after capture, abort inventory changes and flag the payment for reconciliation and refund. Test two competing orders for the last item.
5. Keep email outside the transaction. Retry failed alerts without repeatedly notifying the admin for an unchanged shortage.
