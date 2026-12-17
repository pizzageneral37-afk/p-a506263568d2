// Brand layer: swap this file (and the CSS tokens in brand.css) per brand.
window.BRAND = {
  id: "otg",
  name: "On the Go",
  logo: "assets/otg-logo.svg",
  appIcon: "assets/playberry.png",
  appName: "Playberry",
  cardShape: "tile",            // "tile" (OTG) | "strip" (rows like Billing). Other brands can add their own shape in brand.css
  currency: "$",
  // Real Strimplay OTG plans (Billing page, Dec 17, 2026)
  plans: [
    { id: "30",  label: "30 days",  days: 30,  price: 24.99 },
    { id: "90",  label: "90 Days",  days: 90,  price: 51.99 },
    { id: "180", label: "180 Days", days: 180, price: 89.99, tag: "Most popular" },
    { id: "365", label: "365 Days", days: 365, price: 159.99 }
  ],
  defaultPlan: "180",
  // Real Strimplay /pay method labels. "group" decides where they show; order = display order.
  methods: [
    { id: "applepay",  label: "Apple Pay, Via Card Payment 1",   icon: "card", group: "main" },
    { id: "gpay",      label: "Google Pay, Via Card Payment 1",  icon: "card", group: "main" },
    { id: "moonpay",   label: "Credit / Debit Card, powered by Moonpay",   icon: "assets/pay/moonpay.png", group: "main" },
    { id: "topper",    label: "Credit / Debit Card, powered by Topper Pay", icon: "assets/pay/topper.png", group: "main" },
    { id: "cashapp",   label: "CashApp, Via Card Payment 1",     icon: "assets/pay/cashapp.png", group: "main" },
    { id: "btc",       label: "BTC",            icon: "assets/pay/btc.png", group: "crypto" },
    { id: "bitget",    label: "Bitget",         icon: "assets/pay/bitget.png", group: "crypto" },
    { id: "cryptocom", label: "Crypto.com",     icon: "assets/pay/cryptocom.png", group: "crypto" },
    { id: "usdt",      label: "USDT (Polygon)", icon: "assets/pay/usdt.png", group: "crypto" },
    { id: "binance",   label: "Binance",        icon: "assets/pay/binance.png", group: "crypto" },
    { id: "bitbuy",    label: "BITBUY",         icon: "assets/pay/bitbuy.png", group: "crypto" },
    { id: "coinsmart", label: "Coin Smart",     icon: "assets/pay/coinsmart.png", group: "crypto" }
  ],
  // Real unfinished payment seen on the expired test user (Billing, Dec 17, 2026)
  unfinished: { plan: "30 days", price: 24.99, started: "Dec 17, 2026, 6:18 PM" }
};