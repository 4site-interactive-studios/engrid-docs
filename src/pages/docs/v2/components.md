---
title: All components
description: ENgrid's documented components, grouped by what they do, with a link to each one's documentation.
---

ENgrid's documented components are grouped below by what they do. Click a card to open its documentation.

{% callout title="What the icons mean" %}
⚡ **Works automatically.** No setting, code block, or CSS class needed. It runs on its own on the pages it applies to, such as donation pages, and some react to values in the page link. Components without it need setup, as their page explains.

⭐ **Only in ENgrid.** We didn't find a native Engaging Networks feature that does the same thing. Components without it improve or replace an EN feature. The main ones are compared on [ENgrid vs. Native EN Features](/docs/v2/engrid-vs-native-en).
{% /callout %}

## Donation amounts

How amounts are suggested, entered, and shown to donors.

{% component-grid %}
{% component-card title="Amount Label" href="/docs/v2/currency-donation-amounts#amount-label" description="Adds the currency symbol to amount buttons that only show a number." auto=true /%}
{% component-card title="Other Amount" href="/docs/v2/currency-donation-amounts#other-amount" description="Selects the Other option as soon as the donor types an amount, and cleans up the number." auto=true /%}
{% component-card title="Min Max Amount" href="/docs/v2/currency-donation-amounts#min-max-amount" description="About a second after the donor changes the amount, shows an error if it's below the minimum or above the maximum." auto=true /%}
{% component-card title="Swap Amounts" href="/docs/v2/currency-donation-amounts#swap-amounts" description="Shows a different set of suggested amounts for each gift frequency, like one-time, monthly, or annual." /%}
{% component-card title="Sticky NSG" href="/docs/v2/sticky-nsg" description="Keeps the Next Suggested Gift amounts from a campaign link for 30 days, so they show on later visits." /%}
{% component-card title="Set Recurr Freq" href="/docs/v2/currency-donation-amounts#set-recurrence-frequency" description="Lets a link or checkbox set the gift frequency, like a Give monthly link." exclusive=true /%}
{% component-card title="Custom Currency" href="/docs/v2/currency-donation-amounts#custom-currency" description="Changes the currency choices based on the donor's country." /%}
{% component-card title="Live Variables" href="/docs/v2/live-variables" description="Shows the current gift amount in page text and on the Donate button." /%}
{% component-card title="Live Currency" href="/docs/v2/currency-donation-amounts#live-currency" description="Updates the currency symbol in page text when the donor changes currency." exclusive=true /%}
{% component-card title="Live Frequency" href="/docs/v2/currency-donation-amounts#live-frequency" description="Updates the frequency in page text, like monthly or annual, when the donor changes it." exclusive=true /%}
{% /component-grid %}

## Upsells and premiums

Asking for a bigger or recurring gift, and thank you gifts.

{% component-grid %}
{% component-card title="Upsell Lightbox" href="/docs/v2/upsells#donation-one-time-upsell-lightbox" description="Pop-up that asks one-time donors to give on a recurring basis before the gift goes through." /%}
{% component-card title="Upsell Checkbox" href="/docs/v2/upsells#donation-upsell-checkbox" description="Checkbox that turns a one-time gift into a monthly one, with a suggested amount." /%}
{% component-card title="Frequency Upsell" href="/docs/v2/upsells#donation-frequency-lightbox" description="Pop-up that asks donors to give at another frequency, such as annual." /%}
{% component-card title="Custom Premium" href="/docs/v2/custom-premium" description="Shows only the premium gifts that match the gift amount and frequency." /%}
{% component-card title="Premium Gift" href="/docs/v2/custom-premium" description="On premium gift pages, lets donors pick a gift by clicking its title or description, and adds labels for screen readers." auto=true /%}
{% component-card title="Post Donation Embed" href="/docs/v2/post-donation-embed" description="Shows a follow-up donation form on the thank you page, already filled in." /%}
{% /component-grid %}

## Payments

Payment methods and secure card fields.

{% component-grid %}
{% component-card title="Digital Wallets" href="/docs/v2/payment-methods-digital-wallets#digital-wallets" description="On donation and event pages, shows the wallets turned on in EN, like Apple Pay, Google Pay, PayPal, or Venmo, next to the other payment choices." auto=true /%}
{% component-card title="Apple Pay" href="/docs/v2/payment-methods-digital-wallets#apple-pay" description="Lets donors pay with Apple Pay in Safari, once the merchant details are added." /%}
{% component-card title="Give By Select" href="/docs/v2/payment-methods-digital-wallets#give-by-select" description="Shows payment methods as buttons instead of a dropdown." /%}
{% component-card title="Preferred Payment Method" href="/docs/v2/preferred-payment-method" description="Chooses which payment method is selected when the page loads." /%}
{% component-card title="Stripe Financial Connections" href="/docs/v2/payment-security#stripe-financial-connections" description="Turns the Donate button back on when the donor closes the Stripe bank window." auto=true /%}
{% component-card title="VGS" href="/docs/v2/payment-security#vgs-very-good-security" description="On pages with VGS card fields, styles the fields to match the page." auto=true /%}
{% /component-grid %}

## Form fields

Making forms faster and easier to fill in.

{% component-grid %}
{% component-card title="A11y" href="/docs/v2/form-field-enhancements#accessibility-a11y" description="Adds labels screen readers need to required fields, radio groups, and the other amount field." auto=true /%}
{% component-card title="Autocomplete" href="/docs/v2/form-field-enhancements#autocomplete" description="Lets browsers fill in name, email, phone, address, and card fields." auto=true /%}
{% component-card title="Auto Year" href="/docs/v2/auto-fill-smart-defaults#auto-year" description="Keeps the card expiration year list current: this year and the next 19." /%}
{% component-card title="Capitalize Fields" href="/docs/v2/form-field-enhancements#capitalize-fields" description="Capitalizes names and addresses when the form is submitted." exclusive=true /%}
{% component-card title="Checkbox Label" href="/docs/v2/form-field-enhancements#checkbox-label" description="Sets a different checkbox label on each page." exclusive=true /%}
{% component-card title="Input Placeholders" href="/docs/v2/form-field-enhancements#input-placeholders" description="Adds hint text inside form fields." /%}
{% component-card title="Required If Visible" href="/docs/v2/form-field-enhancements#input-required-visibility" description="Makes a field required only when it's showing." /%}
{% component-card title="Universal Opt-In" href="/docs/v2/form-field-enhancements#universal-opt-in" description="Keeps several opt-in checkboxes in sync, so one choice applies to all." exclusive=true /%}
{% /component-grid %}

## Country and address

Fields and pages that adapt to where the donor lives.

{% component-grid %}
{% component-card title="Translate Fields" href="/docs/v2/international-form-addresses" description="Changes address labels to match the donor's country, like Province for Canada." auto=true /%}
{% component-card title="Auto Country Select" href="/docs/v2/auto-fill-smart-defaults#auto-country-select" description="Fills in the country from the donor's location." /%}
{% component-card title="Country Disable" href="/docs/v2/country-redirect-controls#country-disable" description="Removes countries from the country list." /%}
{% component-card title="Country Redirect" href="/docs/v2/country-redirect-controls#country-redirect" description="Sends donors to another page when they pick certain countries. One list covers all your pages, and their details carry over." /%}
{% component-card title="US Only Form" href="/docs/v2/country-redirect-controls#us-only-form" description="Locks the country field to United States and adds a note that the form only accepts US addresses." /%}
{% component-card title="Expand Region Name" href="/docs/v2/expand-region-name" description="Saves the full state or province name, like Florida next to FL." exclusive=true /%}
{% /component-grid %}

## Validation

Catching mistakes before the form goes through.

{% component-grid %}
{% component-card title="EN Validators" href="/docs/v2/form-validation#en-custom-validators" description="Shows the errors from EN's custom validation rules while donors type." /%}
{% component-card title="Neverbounce" href="/docs/v2/form-validation#never-bounce-email-validation" description="Checks that an email address can receive mail, with NeverBounce." exclusive=true /%}
{% component-card title="FreshAddress" href="/docs/v2/form-validation#fresh-address-email-validation" description="Checks email addresses with FreshAddress." exclusive=true /%}
{% component-card title="TidyContact" href="/docs/v2/tidycontact" description="Checks and standardizes addresses and phone numbers with 4Site's TidyContact service." exclusive=true /%}
{% component-card title="TidyContact Email" href="/docs/v2/tidycontact#tidy-contact-email" description="Checks email addresses with 4Site's TidyContact service. It has its own setting." exclusive=true /%}
{% component-card title="Postal Code Validator" href="/docs/v2/form-validation#us-postal-code-validator" description="Checks and formats US ZIP codes." /%}
{% /component-grid %}

## Returning donors and pre-fill

Saving donors from typing the same details again.

{% component-grid %}
{% component-card title="Remember Me" href="/docs/v2/remember-me" description="Saves the donor's details on their device, if they opt in, and fills them in next time." exclusive=true /%}
{% component-card title="Welcome Back" href="/docs/v2/welcome-back" description="Greets returning donors and hides the details they already gave." exclusive=true /%}
{% component-card title="Fast Form Fill" href="/docs/v2/welcome-back#activating-the-welcome-back-component" description="Hides the personal details or address section once all its required fields are filled in." exclusive=true /%}
{% component-card title="Sticky Pre-population" href="/docs/v2/sticky-prepopulation" description="Keeps the details EN filled in from a campaign link for 7 days, so they're there on later visits to the same page." /%}
{% component-card title="Url To Form" href="/docs/v2/data-and-url-parameters#url-to-form" description="Fills form fields from values in the page link." auto=true /%}
{% component-card title="Autosubmit" href="/docs/v2/auto-fill-smart-defaults#autosubmit" description="Submits the form on its own when the link asks for it, to chain forms together." auto=true exclusive=true /%}
{% /component-grid %}

## Showing and hiding content

Content that changes based on the donor's choices.

{% component-grid %}
{% component-card title="Show Hide Radio Checkboxes" href="/docs/v2/show-hide-radio-checkboxes" description="Shows or hides content based on the donor's radio button and checkbox answers." /%}
{% component-card title="Show If Amount" href="/docs/v2/currency-donation-amounts#show-if-amount" description="Shows or hides content based on the gift amount, also on thank you pages." /%}
{% component-card title="Show If Present" href="/docs/v2/conditional-content-helper-classes#hide-show-based-on-presence-of-question" description="Shows or hides content depending on whether a question is on the page." /%}
{% component-card title="Thank You Page Conditional Content" href="/docs/v2/show-hide-radio-checkboxes#session-state-management" description="Shows thank you page content based on the donor's answers on the form." exclusive=true /%}
{% component-card title="Click To Expand" href="/docs/v2/click-to-expand" description="Shows the first lines of long text, with a button to read more." exclusive=true /%}
{% component-card title="Data Hide" href="/docs/v2/data-and-url-parameters#data-hide" description="Hides parts of the page through the link, for tests or page variants." auto=true exclusive=true /%}
{% component-card title="Data Replace" href="/docs/v2/data-and-url-parameters#data-replace" description="Fills placeholders in page text with values from the link." exclusive=true /%}
{% /component-grid %}

## Page design

Layout, images, and pop-ups.

{% component-grid %}
{% component-card title="Page Background" href="/docs/v2/page-backgrounds" description="Uses an image from the page as the full page background." exclusive=true /%}
{% component-card title="Page Background Rotation" href="/docs/v2/page-background-rotation" description="Rotates several background images with a fade." exclusive=true /%}
{% component-card title="Media Attribution" href="/docs/v2/media-attribution" description="Adds photo credits on top of images and videos." exclusive=true /%}
{% component-card title="Mobile CTA" href="/docs/v2/mobile-cta" description="Floating button on phones that takes donors back to the form." exclusive=true /%}
{% component-card title="Exit Intent Lightbox" href="/docs/v2/exit-intent-lightbox" description="Pop-up that shows when a visitor is about to leave the page." exclusive=true /%}
{% component-card title="Progress Bar" href="/docs/v2/progress-bar" description="Shows how far the donor is in a multi-step form, or progress toward a goal using numbers you enter." /%}
{% component-card title="Ticker" href="/docs/v2/ticker" description="Scrolling list of names or messages, like recent donors." exclusive=true /%}
{% component-card title="Opt-In Ladder" href="/docs/v2/opt-in-ladder" description="Asks for opt-ins one at a time on the thank you page." exclusive=true /%}
{% component-card title="Skip Link" href="/docs/v2/skip-link" description="Adds a Skip to main content link for keyboard and screen reader users." auto=true exclusive=true /%}
{% component-card title="Src Defer" href="/docs/v2/deferred-asset-loading" description="Loads images and background videos only when needed, so pages open faster." auto=true exclusive=true /%}
{% /component-grid %}

## Advocacy, ecards, events, and Supporter Hub

Improvements for page types beyond donations.

{% component-grid %}
{% component-card title="Advocacy" href="/docs/v2/advocacy-features#advocacy" description="Makes the whole row clickable when supporters pick who to contact." auto=true /%}
{% component-card title="Add Name To Message" href="/docs/v2/advocacy-features#add-name-to-message" description="Signs email-to-target messages with the supporter's name when the message doesn't include it." auto=true /%}
{% component-card title="Ecard To Target" href="/docs/v2/advocacy-features#ecard-to-target" description="Sends an ecard to a set target, like an email-to-target action." exclusive=true /%}
{% component-card title="Embedded Ecard" href="/docs/v2/embedded-ecard" description="Lets donors send an ecard from the donation page." exclusive=true /%}
{% component-card title="Event Tickets" href="/docs/v2/event-tickets" description="Shows ticket prices as currency, like $100 instead of 100 USD." auto=true /%}
{% component-card title="Supporter Hub" href="/docs/v2/supporter-hub" description="Opens the card form in one click, blocks repeat submits, and adds keyboard and screen reader support." auto=true /%}
{% /component-grid %}

## Tracking and embedding

Analytics and pages inside other pages.

{% component-grid %}
{% component-card title="DataLayer" href="/docs/v2/gtm-datalayer" description="Sends page and gift details to Google Tag Manager." auto=true /%}
{% component-card title="IFrame" href="/docs/v2/embedding-engrid" description="Embeds one EN page inside another and fits it to the space." auto=true /%}
{% component-card title="Iframe Queue" href="/docs/v2/iframe-queue" description="Submits several embedded pages one after another." exclusive=true /%}
{% /component-grid %}

## For developers

Tools for the people who build and test ENgrid pages.

{% component-grid %}
{% component-card title="ENGrid Core Functions" href="/docs/v2/engrid-core-functions" description="Shared functions the other components use." exclusive=true /%}
{% component-card title="Data Attributes" href="/docs/v2/data-and-url-parameters#data-attributes" description="Adds page details, like the page type and payment method, to the page for styling." auto=true exclusive=true /%}
{% component-card title="Url Params To Body Attrs" href="/docs/v2/data-and-url-parameters#url-parameters-to-body-attributes" description="Turns link values that start with data-engrid- into page attributes." auto=true exclusive=true /%}
{% component-card title="Set Attr" href="/docs/v2/data-and-url-parameters#set-attribute" description="Lets a click set a page attribute, to switch styles on and off." exclusive=true /%}
{% component-card title="Input Has Value And Focus" href="/docs/v2/form-field-enhancements#input-has-value-and-focus" description="Marks fields that have a value or focus, for floating labels and other styles." auto=true exclusive=true /%}
{% component-card title="Modal" href="/docs/v2/custom-lightboxes" description="Base for building your own accessible pop-ups." exclusive=true /%}
{% component-card title="Cookie" href="/docs/v2/cookies#cookie-utilities" description="Reads and saves browser cookies." exclusive=true /%}
{% component-card title="Debug Panel" href="/docs/v2/debug-tools#debug-panel" description="Testing panel with shortcuts to fill forms and switch layouts, in debug mode." exclusive=true /%}
{% component-card title="Debug Hidden Fields" href="/docs/v2/debug-tools#debug-hidden-fields" description="Shows hidden fields in debug mode so you can check their values." exclusive=true /%}
{% component-card title="Logger" href="/docs/v2/debug-tools#logger" description="Writes color-coded messages to the browser console in debug mode." exclusive=true /%}
{% component-card title="BrandHTML" href="/docs/v2/debug-tools#branding-html-toggle" description="Shows a style guide of common HTML and EN fields on the page, to check the theme's styles." exclusive=true /%}
{% component-card title="Loader" href="/docs/v2/loader" description="Loads another ENgrid version, like a test branch, without changing the page template." exclusive=true /%}
{% component-card title="Version" href="/docs/v2/version" description="Shows which ENgrid version is running." exclusive=true /%}
{% component-card title="Deprecated" href="/docs/v2/deprecated" description="Updates old ENgrid class names to the current ones." auto=true exclusive=true /%}
{% /component-grid %}
