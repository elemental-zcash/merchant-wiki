# Verification and confirmations (/docs/payments/confirmations)

## Verify on the receiving side [#verify-on-the-receiving-side]

Check the recipient, received amount, network, and the order association using your merchant wallet or payment service. A customer's screenshot is not a receiving-side record.

## Write an acceptance policy [#write-an-acceptance-policy]

Define which observed status allows fulfillment and which cases require review. Record how your service exposes confirmations and how it behaves when synchronization is interrupted.

Keep payment detection separate from order fulfillment. Repeated events or retries should not deliver an order twice.

## To expand [#to-expand]

Add integration-specific status mappings, tested confirmation examples, and procedures for network reorganizations, wallet resynchronization, and stale invoice displays.
