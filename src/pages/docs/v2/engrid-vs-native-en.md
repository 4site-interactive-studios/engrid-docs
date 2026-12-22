---
title: ENgrid vs. Native EN Features
description: How ENgrid compares with the Engaging Networks features that do similar things.
---

ENgrid is 4Site's layer on top of Engaging Networks (EN). The tables below show where it does more, where it works differently, and where EN already covers it.

{% callout title="You should know!" %}
Checked against EN release 6.7.0 (November 2026), on Page Builder pages.
{% /callout %}

## Upsell lightbox

The pop-up that asks a donor to give more right before the gift goes through.

|  | [EN](https://knowledge.engagingnetworks.net/pages/upsell-pop-up-lightboxes) | [ENgrid](/docs/v2/upsells#donation-one-time-upsell-lightbox) |
| --- | --- | --- |
| Asks one-time donors to give on a recurring basis | ✅ | ✅ Any frequency on the form, including annual |
| Asks monthly donors to increase their gift | ✅ | ❌ |
| Donor can type their own amount | ❌ | ✅ |
| Suggested amount includes the fee cover | ❌ | ✅ |
| Results | EN's upsell reports | Google Analytics or an EN field |

**When to use each:** EN's lightbox turns one-time gifts into recurring ones and asks monthly donors for more. ENgrid's asks for a specific frequency, such as annual, and lets donors type their own amount. Use one lightbox per page.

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

**When to use each:** ENgrid classes cover most cases: any block, based on the gift, the frequency, or other answers, including thank you pages. EN conditional content personalizes a page by supporter profile.

## Pre-filled forms and returning donors

Saving donors from typing their details again.

|  | [EN](https://knowledge.engagingnetworks.net/youraccount/pre-populating-form-fields) | ENgrid |
| --- | --- | --- |
| Fills the form from an email link | ✅ First visit only | ✅ Later visits to the same page too, with [Sticky Pre-population](/docs/v2/sticky-prepopulation) |
| Remembers donors who come back without a link | ❌ | ✅ If they opt in, with [Remember Me](/docs/v2/remember-me) |

**When to use each:** Together. EN fills the form from email links, and ENgrid saves returning donors from retyping their details.

## More differences

Smaller differences, split into what ENgrid adds and where the two work differently.

### ENgrid does more

|  | EN | ENgrid |
| --- | --- | --- |
| Checks that an email address can receive mail | ❌ [Format only](https://knowledge.engagingnetworks.net/pages/managing-validators) | ✅ With [NeverBounce](/docs/v2/form-validation#never-bounce-email-validation), [FreshAddress](/docs/v2/form-validation#fresh-address-email-validation), or [TidyContact](/docs/v2/tidycontact#tidy-contact-email) |
| Splits a form into steps on one page, without submitting in between | ❌ All fields on one page, or across several pages. Moving to the next page submits the form | ✅ [Single-page multistep](/docs/v2/single-page-multistep), set up by 4Site |
| Shows the gift amount on the Donate button | ❌ Gift total in text blocks only | ✅ [Live Variables](/docs/v2/live-variables), also in page text |

### Different approaches

|  | EN | ENgrid |
| --- | --- | --- |
| Address fields for the donor's country | Labels [follow the visitor's browser language](https://knowledge.engagingnetworks.net/pagebuilder/locales), not their country | [Translate Fields](/docs/v2/international-form-addresses) matches the country the donor picks |
| Premium gifts | [Gift rules](https://knowledge.engagingnetworks.net/pages/premium-gift-block) in Page Builder | [Custom Premium](/docs/v2/custom-premium) shows only the gifts that match the amount and frequency |
| Follow-up gift on the thank you page | [Opens a Smart Page](https://knowledge.engagingnetworks.net/newsupdates/2026-release-notes) in a pop-up | [Post Donation Embed](/docs/v2/post-donation-embed) shows a follow-up page you choose inside the thank you page |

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
| [Stripe bank payments](https://knowledge.engagingnetworks.net/fundraising/the-stripe-payment-gateway) | When the donor closes the Stripe window where they log in to their bank, EN leaves the Donate button disabled and the gift can't be completed. ENgrid [turns the button back on](/docs/v2/payment-security#stripe-financial-connections) as soon as the window closes |
| [Secure card fields](https://knowledge.engagingnetworks.net/softwaresecurityandprivacy/enhancing-security-at-engaging-networks) | Card fields [match the page's style](/docs/v2/payment-security#vgs-very-good-security), show card logos, and can limit which card brands are accepted |

### Donor experience

| EN feature | What ENgrid adds |
| --- | --- |
| [Supporter Hub](https://knowledge.engagingnetworks.net/pages/supporter-hub) | Clicking the card field [opens the card form right away](/docs/v2/supporter-hub). Repeat clicks on submit buttons are blocked for 10 seconds, and the hub works with a keyboard and screen readers |
| [Event tickets](https://knowledge.engagingnetworks.net/pages/events) | Ticket prices [show in the visitor's format](/docs/v2/event-tickets), such as $100 instead of 100 USD |
| [Accessibility](https://knowledge.engagingnetworks.net/pages/accessible-ready-blueprint-templates-for-page-buil) | Screen readers get [labels for required fields, radio groups, and the other amount field](/docs/v2/form-field-enhancements#accessibility-a11y), and e-card images get alt text automatically |

## Smart Pages features on Page Builder

[Smart Pages](https://knowledge.engagingnetworks.net/pages/smart-pages) are EN's quick, no-code pages, and they can't use ENgrid. On Page Builder with ENgrid, you get these Smart Pages features too:

| Smart Pages feature | On Page Builder |
| --- | --- |
| Impact text for each suggested amount | ENgrid [Swap Amounts](/docs/v2/currency-donation-amounts#swap-amounts), with the impact text in each amount's label |
| Recurring gift callout | ENgrid [Upsell Checkbox](/docs/v2/upsells#donation-upsell-checkbox) |
| Country filled in from the supporter's location | ENgrid [Auto Country Select](/docs/v2/auto-fill-smart-defaults#auto-country-select) |

## ENgrid features EN doesn't have

ENgrid includes many features EN has no equivalent for. See them marked with ⭐ on [All components](/docs/v2/components), or browse the [Features Overview](/docs/v2/features-overview).
