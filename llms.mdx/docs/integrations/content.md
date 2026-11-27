# Payment processors and integrations (/docs/integrations)

Start with the checkout experience you need: payment links, an online-store integration, or a point of sale. [ZecHub's payment processor directory](https://zechub.wiki/payment-processors) is a useful overview of the Zcash ecosystem, including BTCPay Server, CipherPay, ZGo, Flexa, NOWPayments, CoinGate, and Plisio. Follow each project's current documentation for availability, supported payment types, and terms.

## Merchant checkout tools [#merchant-checkout-tools]

| Option | Hosting and control | Fees and operating costs |
| --- | --- | --- |
| [BTCPay Server with the Zcash plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Self-hosted invoicing and store integrations. You operate the server and the plugin's wallet/node services. | BTCPay software charges no processing fee. Budget for hosting, maintenance, and network transaction fees. A third-party host may charge separately. |
| [CipherPay](https://www.cipherpay.app/en/docs) | Hosted checkout, payment links, store integrations, and POS; self-hosting is also available. Its non-custodial model uses a viewing key to detect payments sent to your wallet. | Its [FAQ](https://www.cipherpay.app/en/faq) currently lists a 1% payment fee for the hosted service and free self-hosting. Infrastructure and network fees are separate costs. |

BTCPay's [general FAQ](https://docs.btcpayserver.org/FAQ/General/) describes the software's fee model. Zcash support comes through the plugin: its README currently warns that stores share one Zcash wallet, so the instance should not be shared with other merchants. See our [BTCPay overview](/docs/integrations/btcpay-server).

Non-custodial hosting still involves a data-access decision: a service with your viewing key can inspect wallet activity even though it cannot spend your funds.

## Compare the whole cost [#compare-the-whole-cost]

Distinguish **processor fees**, **network transaction fees**, **hosting and support**, and **conversion or withdrawal costs**. Free software does not make on-chain transactions free. Zcash's conventional fee mechanism is described in [ZIP 317](https://zips.z.cash/zip-0317); check the wallet's quoted fee for the actual transaction, including refunds.

Before choosing, check shielded-payment support, wallet compatibility, who holds keys, what data the service can see, exports for accounting, and whether settlement is in ZEC or converted funds. Recheck pricing and regional availability with the provider.

## Wallet backends for developers [#wallet-backends-for-developers]

If you already run a Bitcoin- or Monero-based payment stack, these projects provide a Zcash wallet interface behind your own checkout. You supply the invoice, order-matching, and fulfillment logic.

| Project | Familiar interface | Integration considerations |
| --- | --- | --- |
| [zcash-wallet-rpc](https://github.com/elemental-pay/zcash-wallet-rpc) | Monero-style account, address, and transfer operations, with names such as `create_address` and `get_transfers`. | The current implementation uses custom HTTP POST paths. Treat it as an adaptation path for a Monero-oriented stack, and verify request/response mappings rather than assuming wire compatibility. |
| [zecd](https://zecd.org/) | Bitcoin Core-style JSON-RPC, including `getnewaddress`, `listtransactions`, and `sendtoaddress`. | Designed for Bitcoin RPC clients. Review its compatibility boundaries and Zcash-specific behavior before reusing your existing integration. |

The Monero-style comparison is based on [zcash-wallet-rpc's routing source](https://github.com/elemental-pay/zcash-wallet-rpc/blob/c6c38123add00c2565f4c16c9839f187215a44dc/src/rpc/router.rs) and the [Monero wallet RPC reference](https://docs.getmonero.org/rpc-library/wallet-rpc/). zecd documents its interface and deployment choices on [zecd.org](https://zecd.org/). These are overview pointers; neither backend has been integration-tested by this wiki.

For implementation planning, see [custom checkout](/docs/integrations/custom-checkout). For business preparation, see [accounting and regulation](/docs/operations/accounting-and-regulation).

*Project descriptions and pricing checked on 13 October 2026.*
