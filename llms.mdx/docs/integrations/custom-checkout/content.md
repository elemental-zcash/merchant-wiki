# Custom checkout (/docs/integrations/custom-checkout)

## Choose a wallet backend [#choose-a-wallet-backend]

For an existing Bitcoin or Monero payment stack, start with the [wallet backend comparison](/docs/integrations#wallet-backends-for-developers): zecd uses Bitcoin Core-style RPC, while zcash-wallet-rpc exposes Monero-style operations through custom HTTP endpoints. Follow the upstream projects for API details.

## Separate responsibilities [#separate-responsibilities]

| Component | Responsibility |
| --- | --- |
| Checkout | Order details, requested amount, and expiry policy |
| Wallet or payment service | Receiving requests and reporting incoming payments |
| Payment worker | Matching observed payments and applying acceptance rules |
| Fulfillment | Completing accepted orders once |
| Operations | Monitoring, reconciliation, and exception handling |

## Design checklist [#design-checklist]

- Represent ZEC amounts with an exact decimal or integer base-unit format.
- Persist order references and payment associations.
- Make event processing and fulfillment safe to retry.
- Keep spending credentials out of browser code.
- Handle disconnected services and delayed observations.

## To expand [#to-expand]

Add a concrete API walkthrough, a versioned event schema, and tests for retries, partial payments, and service restarts.
