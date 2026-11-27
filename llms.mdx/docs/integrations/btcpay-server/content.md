# BTCPay Server (/docs/integrations/btcpay-server)

## Upstream project [#upstream-project]

The [Zcash plugin project](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) provides Zcash support for BTCPay Server. Use its current installation documentation as the source of deployment instructions.

<Callout title="Guide status">
This page is a documentation outline. No deployment or compatibility verification is recorded here yet.
</Callout>

## Hosting and fees [#hosting-and-fees]

BTCPay is self-hosted software with no software processing fee; hosting, maintenance, and Zcash network fees still need to be budgeted. See the [payment tools comparison](/docs/integrations) and [BTCPay FAQ](https://docs.btcpayserver.org/FAQ/General/).

The [Zcash plugin README](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) currently warns that all stores in an instance share one wallet and advises against sharing the instance. Review that limitation before deployment.

## Walkthrough to add [#walkthrough-to-add]

1. Record the BTCPay Server and plugin versions.
2. Describe the node and wallet service requirements.
3. Install the plugin using upstream instructions.
4. Configure the store's payment method.
5. Create and pay a test invoice.
6. Verify payment status, order completion, and reconciliation.

## Limitations to verify [#limitations-to-verify]

Document wallet sharing across stores, access boundaries, supported address types, backup behavior, and any restrictions stated by the plugin version under test.
