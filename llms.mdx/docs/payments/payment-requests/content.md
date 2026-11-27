# Payment requests (/docs/payments/payment-requests)

## Standard payment links [#standard-payment-links]

[ZIP 321](https://zips.z.cash/zip-0321) defines Zcash payment request URIs using the `zcash:` scheme. Compatible wallets can use a link or QR code to populate a payment.

## Request checklist [#request-checklist]

- Generate the request with a library or payment tool that implements the standard.
- Include the intended recipient and amount.
- Confirm both the address and request use the intended network.
- Test the QR code and deep link with the wallets you support.
- Show a readable amount and recipient alongside the QR code.
- Keep order association and expiry logic in your checkout system.

A payment request does not prove that payment occurred. Verification belongs in the receiving wallet or payment service.

## To expand [#to-expand]

Add valid test-network URI examples, a tested wallet compatibility table, and guidance for memo-based order association where supported.
