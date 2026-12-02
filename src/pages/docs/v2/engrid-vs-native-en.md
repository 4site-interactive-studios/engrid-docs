---
title: ENgrid vs. Native EN Features
description: How ENgrid compares with the Engaging Networks features that do similar things, and which one to use.
---

ENgrid is 4Site's layer on top of Engaging Networks (EN). The tables below show where it does more, where it works differently, and where EN already covers it. ✅ means yes, ❌ means no.

{% callout title="You should know!" %}
Checked against EN release 6.7.0 (November 2026), on Page Builder pages. ENgrid doesn't run on EN's Smart Pages, which don't allow custom code.
{% /callout %}

## Upsell lightbox

The pop-up that asks a donor to give more right before the gift goes through.

|  | [EN](https://knowledge.engagingnetworks.net/pages/upsell-pop-up-lightboxes) | [ENgrid](/docs/v2/upsells#donation-one-time-upsell-lightbox) |
| --- | --- | --- |
| Asks one-time donors to give on a recurring basis | ✅ | ✅ Any frequency on the form, including annual |
| Asks monthly donors to increase their gift | ✅ | ❌ |
| Donor can type their own amount | ❌ | ✅ |
| Suggested amount includes the fee cover | ❌ | ✅ |
| Set up in | EN's lightbox editor | A short code snippet on the page, which 4Site can set up |
| Results | EN's upsell reports | Google Analytics or an EN field |

**Which to use:** EN's to turn one-time gifts into recurring ones, or to ask monthly donors for more. ENgrid's to ask for a specific frequency, such as annual, or to let donors type their own amount. Use one lightbox per page.

## Showing and hiding content

Content that changes based on the donor's choices, like an impact message for larger gifts.

|  | [EN form dependencies](https://knowledge.engagingnetworks.net/pages/form-dependencies) | [EN conditional content](https://knowledge.engagingnetworks.net/pages/conditional-content-in-pages) | [ENgrid helper classes](/docs/v2/conditional-content-helper-classes) |
| --- | --- | --- | --- |
| Shows or hides form fields and questions | ✅ | ❌ | ✅ |
| Shows or hides text | ❌ | ✅ | ✅ |
| Shows or hides images and other blocks | ❌ | ❌ | ✅ |
| Reacts to other answers on the form | ✅ | ❌ | ✅ |
| Reacts to the gift amount and frequency | ✅ | ❌ | ✅ |
| Uses the supporter's profile from a campaign link | ❌ | ✅ | ❌ |
| Changes thank you page copy by gift amount | ❌ | ❌ | ✅ |
| Set up in | Page Builder, as IF/THEN rules | Page Builder, one version of each block per profile | Page Builder, with a class on the block |

**Which to use:** ENgrid classes in most cases. They show or hide any block based on the gift, the frequency, or other answers, and they also work on thank you pages. Use EN conditional content only to personalize a page by supporter profile.

## Pre-filled forms and returning donors

Saving donors from typing their details again.

|  | [EN](https://knowledge.engagingnetworks.net/youraccount/pre-populating-form-fields) | ENgrid |
| --- | --- | --- |
| Fills the form from an email link | ✅ First visit only | ✅ Later visits to the same page too, with [Sticky Pre-population](/docs/v2/sticky-prepopulation) |
| Remembers donors who come back without a link | ❌ | ✅ If they opt in, with [Remember Me](/docs/v2/remember-me) |
| Set up in | Works with EN campaign links | Your ENgrid theme, which 4Site can set up |

**Which to use:** Keep EN's on. Add ENgrid's so returning donors don't retype their details.

## Progress bar

A bar that shows progress, toward a fundraising goal or through a form.

|  | [EN display widgets](https://knowledge.engagingnetworks.net/pages/display-widgets) | [ENgrid Progress Bar](/docs/v2/progress-bar) |
| --- | --- | --- |
| Shows progress toward a fundraising goal | ✅ | ❌ |
| Steps in a multi-page form | ❌ | ✅ |
| Set up in | EN's display widget settings | A short code snippet on the page, which 4Site can set up |

**Which to use:** EN's for campaign goals. ENgrid's for form steps.

## Abandoned gifts

Two ways to win back donors who start a gift and don't finish it.

|  | [EN abandonment emails](https://knowledge.engagingnetworks.net/pages/abandonment) | [ENgrid Exit Intent Lightbox](/docs/v2/exit-intent-lightbox) |
| --- | --- | --- |
| Reaches donors before they leave | ❌ | ✅ |
| Reaches donors after they leave | ✅ | ❌ |
| Works for any visitor | ❌ Only donors EN can identify | ✅ |
| Works without the donor's email | ❌ | ✅ |
| When it happens | 2 hours later by default, adjustable | Right away |
| Set up in | EN's abandonment settings | A short code snippet on the page, which 4Site can set up |

**Which to use:** Both. The pop-up catches donors before they leave, and the email brings back the ones it missed.

## More differences

Smaller differences, split into what ENgrid adds and where the two work differently.

### ENgrid does more

|  | EN | ENgrid | Pick ENgrid when |
| --- | --- | --- | --- |
| Checks that an email address can receive mail | ❌ [Format only](https://knowledge.engagingnetworks.net/pages/managing-validators) | ✅ With [NeverBounce](/docs/v2/form-validation#never-bounce-email-validation), [FreshAddress](/docs/v2/form-validation#fresh-address-email-validation), or [TidyContact](/docs/v2/tidycontact#tidy-contact-email) | You want fewer bad email addresses |
| Keeps every form step on one page | ❌ A new page per step | ✅ [Single-page multistep](/docs/v2/single-page-multistep), set up by 4Site | You want a multi-step form without page loads |
| Shows the gift amount on the Donate button | ❌ Gift total in text blocks only | ✅ [Live Variables](/docs/v2/live-variables), also in page text | You want the gift amount on the Donate button |

### Different approaches

|  | EN | ENgrid | Pick ENgrid when |
| --- | --- | --- | --- |
| Address fields for the donor's country | Labels [follow the visitor's browser language](https://knowledge.engagingnetworks.net/pagebuilder/locales), not their country | [Translate Fields](/docs/v2/international-form-addresses) matches the country the donor picks | Donors come from several countries |
| Premium gifts | [Gift rules](https://knowledge.engagingnetworks.net/pages/premium-gift-block) in Page Builder | [Custom Premium](/docs/v2/custom-premium) shows only the gifts that match the amount and frequency | You need different gift rules on the same page |
| Follow-up gift on the thank you page | [Opens a Smart Page](https://knowledge.engagingnetworks.net/newsupdates/2026-release-notes) in a pop-up | [Post Donation Embed](/docs/v2/post-donation-embed) shows a follow-up page you choose inside the thank you page | You want the follow-up to be a regular Page Builder page, not a Smart Page |
| Sending donors to their country's page | [Redirects after they submit](https://knowledge.engagingnetworks.net/pages/processing-rules-redirect-and-filter) | [Country Redirect](/docs/v2/country-redirect-controls#country-redirect) redirects as soon as they pick a country | You run a separate page for each country |

## Where ENgrid improves an EN feature

ENgrid works on top of these EN features. Keep them on.

### Forms

| EN feature | What ENgrid adds |
| --- | --- |
| [Amount limits](https://knowledge.engagingnetworks.net/pages/managing-validators) | Donors see the [out-of-range error](/docs/v2/currency-donation-amounts#min-max-amount) about a second after they change the amount, not only when they submit |
| [Custom validation rules](https://knowledge.engagingnetworks.net/pages/managing-validators) | Donors see [errors while they type](/docs/v2/form-validation#en-custom-validators), not only when they submit |

### Payments

| EN feature | What ENgrid adds |
| --- | --- |
| [Digital wallets](https://knowledge.engagingnetworks.net/fundraising/digital-wallets-apple-pay-google-pay-paypal-one-to) | Donors see Apple Pay, Google Pay, PayPal, and Venmo [next to the other payment choices](/docs/v2/payment-methods-digital-wallets#give-by-select) |
| [Apple Pay through Vantiv](https://knowledge.engagingnetworks.net/youraccount/payment-gateways-summary) | For organizations using Vantiv, adds the [Apple Pay button](/docs/v2/payment-methods-digital-wallets#apple-pay). EN processes the payment but doesn't add the button |
| [Stripe bank payments](https://knowledge.engagingnetworks.net/fundraising/the-stripe-payment-gateway) | When the donor closes the Stripe window where they log in to their bank, EN leaves the Donate button disabled and the gift can't be completed. ENgrid [turns the button back on](/docs/v2/payment-security#stripe-financial-connections) as soon as the window closes |
| [Secure card fields](https://knowledge.engagingnetworks.net/softwaresecurityandprivacy/enhancing-security-at-engaging-networks) | Card fields [match the page's style](/docs/v2/payment-security#vgs-very-good-security), show card logos, and can limit which card brands are accepted |

### Donor experience

| EN feature | What ENgrid adds |
| --- | --- |
| [Supporter Hub](https://knowledge.engagingnetworks.net/pages/supporter-hub) | Clicking the card field [opens the card form right away](/docs/v2/supporter-hub). Repeat clicks on submit buttons are blocked for 10 seconds, and the hub works with a keyboard and screen readers |
| [Event tickets](https://knowledge.engagingnetworks.net/pages/events) | Ticket prices [show in the visitor's format](/docs/v2/event-tickets), such as $100 instead of 100 USD |
| [Accessibility](https://knowledge.engagingnetworks.net/pages/accessible-ready-blueprint-templates-for-page-buil) | Screen readers get [labels for required fields, radio groups, and the other amount field](/docs/v2/form-field-enhancements#accessibility-a11y), and e-card images get alt text automatically. EN's accessible-ready blueprints cover required fields and some radio buttons |

### Website and analytics

| EN feature | What ENgrid adds |
| --- | --- |
| [Embedding pages on your website](https://knowledge.engagingnetworks.net/pages/embedding-pages-in-iframes) | The embedded page [resizes to fit its content](/docs/v2/embedding-engrid) |
| [Google Analytics](https://knowledge.engagingnetworks.net/pages/adding-google-analytics-tracking-on-your-pages) | Gift and form events are [sent to Google Tag Manager](/docs/v2/gtm-datalayer), so you can track gifts and form use in Google Analytics |

## Smart Pages features on Page Builder

[Smart Pages](https://knowledge.engagingnetworks.net/pages/smart-pages) are EN's quick, no-code pages, and they can't use ENgrid. On Page Builder with ENgrid, you get these Smart Pages features too:

| Smart Pages feature | On Page Builder |
| --- | --- |
| Impact text for each suggested amount | ENgrid [Swap Amounts](/docs/v2/currency-donation-amounts#swap-amounts), with the impact text in each amount's label |
| Recurring gift callout | ENgrid [Upsell Checkbox](/docs/v2/upsells#donation-upsell-checkbox) |
| Country filled in from the supporter's location | ENgrid [Auto Country Select](/docs/v2/auto-fill-smart-defaults#auto-country-select) |
| Screen reader support | EN's [accessible-ready blueprints](https://knowledge.engagingnetworks.net/pages/accessible-ready-blueprint-templates-for-page-buil) or ENgrid [A11y](/docs/v2/form-field-enhancements#accessibility-a11y) |

## ENgrid features EN doesn't have

These ENgrid features have no EN equivalent:

- [Ticker](/docs/v2/ticker)
- [Mobile CTA](/docs/v2/mobile-cta)
- [Click to Expand](/docs/v2/click-to-expand)
- [Media Attribution](/docs/v2/media-attribution)
- [Page Background Rotation](/docs/v2/page-background-rotation)
- [Embedded Ecard](/docs/v2/embedded-ecard)
- [Opt-In Ladder](/docs/v2/opt-in-ladder)
- [Universal Opt-In](/docs/v2/form-field-enhancements#universal-opt-in)
- [Expand Region Name](/docs/v2/expand-region-name)
- [Skip Link](/docs/v2/skip-link)
