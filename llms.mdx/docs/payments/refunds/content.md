# Refunds and exceptions (/docs/payments/refunds)

## Exception queue [#exception-queue]

Track partial payments, overpayments, expired invoices, and payments with no matched order. Preserve the order reference, requested amount, observed amount, and the review outcome.

## Refund workflow to document [#refund-workflow-to-document]

1. Find the original order and verify the received payment.
2. Confirm the refund amount and a recipient address with the customer.
3. Check the network and supported address type.
4. Apply the business's authorization process.
5. Send the refund and record its transaction reference.
6. Notify the customer through the existing order-support channel.

## To expand [#to-expand]

Add a tested refund walkthrough, fee handling, duplicate-refund prevention, and templates for customer support.
