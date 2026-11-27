# Your first payment (/docs/getting-started/first-payment)

## Before testing [#before-testing]

Use a supported test network where available. Confirm that the sending wallet, receiving wallet, and checkout all use the same network. Record software versions and the test configuration.

## Walk through the flow [#walk-through-the-flow]

1. Create an order with a reference, a requested amount, and an expiry policy.
2. Generate a receiving address or payment request using your chosen tool.
3. Open the request in the customer wallet and inspect the recipient and amount.
4. Send the test payment.
5. Verify receipt in the merchant wallet or payment service.
6. Apply your acceptance policy before marking the order paid.
7. Record the payment against the order and test the receipt or fulfillment step.

## Exercise exceptions [#exercise-exceptions]

Repeat with an expired request, a partial payment, and a duplicate submission. Check that staff can see what happened and that fulfillment occurs only once.

## To expand [#to-expand]

Add a tested walkthrough with screenshots, wallet versions, network details, expected statuses, and recovery steps.
