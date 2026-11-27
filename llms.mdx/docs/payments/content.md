# Payment workflows (/docs/payments)

## Track an explicit lifecycle [#track-an-explicit-lifecycle]

A checkout can distinguish these business states:

1. **Awaiting payment:** a request has been created.
2. **Detected:** the wallet or service has observed an incoming payment.
3. **Accepted:** the payment meets the merchant's acceptance policy.
4. **Fulfilled:** the order has been completed.
5. **Needs review:** the payment is late, incomplete, duplicated, or otherwise unexpected.

These are suggested application states, not network statuses. Map them to the events your integration actually provides.

## Build the flow [#build-the-flow]

- [Create a payment request](/docs/payments/payment-requests).
- [Define verification and confirmation rules](/docs/payments/confirmations).
- [Document refunds and exceptions](/docs/payments/refunds).
