# On the Go, web player renew flow (Dec 17, 2026)

Clickable prototype of the Renew purchase flow for expired users in the new web player (/portal).

Screens: expired (Already paid + auto-check) > 1 Email > 2 Plans (or Top up wallet) > 3 How do you want to pay? > Payment > Success (back in the player). Payment failed is a proposal.
Use the "All screens" button (bottom left) to jump to any screen and to simulate a failed payment. Add ?clean=1 to hide it.

## Brand layer (swap per brand)
- brands/<id>.js: name, logo file, Terms/Privacy URLs, plan line, plan names/days/prices/save %/tags, payment methods (order, marks, discounts), processor line, cardStyle.
- brands/<id>.css: fonts, color tokens, radii, and the package card shape (.plans.<cardStyle>). OTG = "strip" (horizontal strips with a 12-month ruler filled to plan length).
- index.html: the shared flow (screens, copy, logic). Nothing brand-specific is hard-coded there except the shared copy.

## Sources
- Plans and prices: https://onthego.cc/pricing-and-packages (read Dec 17, 2026).
- Logo: https://onthego.cc/images/icons/logo.svg (byte-identical copy).
- Colors and fonts: live onthego.cc stylesheet (#ff5a13 to #dd1545 gradient, Bricolage Grotesque, Wix Madefor Display).
- Payment buttons: approved OTG checkout design (Apple Pay, Google Pay, Cash App Pay, Crypto 10% off).
