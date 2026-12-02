# Hangers Mall owner demo

A Next.js demo of online shopping, Uyo pickup and delivery, salon and spa appointment requests, order tracking and department reporting.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Use Node.js 20 or newer. For a production-mode preview, run `npm run build` and then `npm start`.

## Owner walkthrough

1. Open the homepage to show the Hangers storefront and logo. The footer has the address, opening hours, phone, WhatsApp and directions.
2. Open **Shop**, add a supermarket item and the sample bakery item, then place a demo pickup or delivery order. Copy its order reference.
3. Open **Salon & Spa** and request an appointment with **Any Available**. Use fictional customer details throughout the demo.
4. Open **Demo admin** at the bottom right and select **Enter dashboard**. Open **Department reports** or select a department card. A mixed order counts towards each relevant department, while each report only shows the value of that department's items. Boutique includes cosmetics and wigs.
5. In **Orders**, update the order status. In **Bookings**, update the appointment status. Return to the storefront to check the order reference in **Track Order**. Use `HM-24081` to show a sample order if needed.

## Demo data

The catalogue uses supplied Hangers photos. Catalogue descriptions reflect what is visible where possible. Bakery has a sample listing with a neutral placeholder pending a photo. Prices, stock, appointment durations, times and transactions are illustrative. The figures represent order or appointment value.

The demo saves records to the current browser. Use the same browser during the walkthrough. Open a fresh private window to start with the seed data. The dashboard is open for presentation use. The demo does not process payments, send automated WhatsApp notifications, reserve real appointments or authenticate staff.

To host a preview, import the project into a Next.js-compatible host such as Vercel. The demo has no environment variables.
