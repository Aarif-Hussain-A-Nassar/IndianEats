# Local Razorpay test setup

The integration is written. You only need your own test credentials to try a payment. Do not paste the secret into chat or commit it.

1. Sign in to https://dashboard.razorpay.com/ or create your account there.
2. Switch the dashboard to **Test Mode**.
3. Open **Account & Settings → API Keys** and select **Generate Key**. Save the Key ID and Key Secret securely. The ID must begin with `rzp_test_`.
4. In the project root, copy `.env.example` to `.env.local` (do not overwrite an existing environment file). Fill in `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. Keep the variable names as supplied; never prefix the secret with `NEXT_PUBLIC_`.
5. Enable automatic payment capture in the Razorpay dashboard payment capture settings. The website confirms orders only after capture, not merely authorization.
6. Restart the local server: stop it with Ctrl+C, then run `npm run dev -- --webpack --hostname 127.0.0.1`.
7. Open http://127.0.0.1:3000, add a product, open your bag and continue to checkout. Enter sample delivery details, then choose **Pay in test mode**.
8. Use Razorpay's current test payment methods from its documentation, not a real card. Exercise both success and failure paths and close the popup once to check cancellation. A successful captured payment displays a confirmed order ID.
9. Check the payment and order in the Razorpay Test Mode dashboard. A local record is also written under `.data/orders/`. If verification is delayed, use **Check payment status** before making another payment.

## Webhooks (optional for the first local payment)

The browser callback verifies local payments without a webhook. Razorpay cannot send webhook events directly to localhost. To test webhook delivery later, use a deliberately configured HTTPS development tunnel or staging endpoint; this project does not create or publish one automatically.

In Test Mode webhook settings, add `https://YOUR-DEVELOPMENT-HOST/api/payments/webhook`, choose a random webhook secret, and put the identical value in `RAZORPAY_WEBHOOK_SECRET`. Subscribe to `payment.captured` and `order.paid`; restart the server after editing environment variables. Signature verification uses the raw body. Repeated events do not create additional orders, and failed attempts cannot downgrade a paid order.

## Catalog and launch requirements

- Edit `src/lib/catalog.ts` for names, descriptions, prices in paise, pack sizes, sample stock and image paths. Replace the SVG placeholders under `public/images/products/` with approved photographs and update those paths.
- All prices, pack sizes and stock are illustrative. This preview does not calculate tax or shipping and does not ship orders.
- Local JSON storage is suitable for this single-machine preview only. Before deployment, use a durable database, transactional updates, inventory reservation, order-creation idempotency, rate limiting, recovery for interrupted payments and an authenticated order-management flow.
- Confirm shipping coverage, fees, taxes, refund/cancellation/privacy policies, business details and all existing marketing claims before launch.
- Complete merchant activation requirements and separately authorize production work. The current implementation deliberately rejects live keys; switching to live payments requires a reviewed code/configuration change, not just replacing a key.

Official references:
- https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/
- https://github.com/razorpay/markdown-docs/blob/master/payments/dashboard/account-settings/api-keys.md

Checks: `npm run lint`, `npx tsc --noEmit`, `node --test tests/payments.cjs`, `npm run build`.
