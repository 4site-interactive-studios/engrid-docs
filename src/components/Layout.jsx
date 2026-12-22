import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import clsx from 'clsx'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Hero } from '@/components/Hero'
import { Logo, Logomark } from '@/components/Logo'
import { MobileNavigation } from '@/components/MobileNavigation'
import { Navigation } from '@/components/Navigation'
import { Prose } from '@/components/Prose'
import { Search } from '@/components/Search'
import { ThemeSelector } from '@/components/ThemeSelector'

export const navigation = [
  {
    title: 'About ENgrid',
    links: [
      { title: 'Features Overview', href: '/docs/v2/features-overview' },
      { title: 'Accessibility Features', href: '/docs/v2/accessibility-overview' },
      { title: 'Analytics & Reporting', href: '/docs/v2/analytics-overview' },
      { title: 'Portfolio & Case Studies', href: '/docs/v2/case-studies' },
      { title: 'Organizations Using ENgrid', href: '/docs/v2/clients' },
    ],
  },
  {
    title: 'Working with 4Site',
    links: [
      { title: 'Implementation Methodology', href: '/docs/v2/implementation-methodology' },
      { title: 'Release Cycle & Code Updates', href: '/docs/v2/release-cycle' },
      { title: 'Retainer Services', href: '/docs/v2/retainer-services' },
    ],
  },
  {
    title: 'Getting Started',
    links: [
      { title: 'Introduction', href: '/' },
      { title: 'Content Editor Guide', href: '/docs/v2/content-editor-guide' },
      { title: 'Training', href: '/docs/v2/training' },
      { title: 'EN Account Buildout', href: '/docs/v2/en-account-buildout' },
      { title: 'PCI Compliance', href: '/docs/v2/pci-compliance' },
    ],
  },
  {
    title: 'Core Concepts',
    links: [
      {
        title: 'ENgrid Scripts and Client Themes',
        href: '/docs/v2/what-is-engrid-and-client-theme',
      },
      {
        title: 'Creating an ENgrid theme',
        href: '/docs/v2/creating-an-engrid-theme',
      },
      {
        title: 'Developing with ENgrid',
        href: '/docs/v2/developing-with-engrid',
      },
      {
        title: 'Deploying ENgrid Assets',
        href: '/docs/v2/deploying-assets',
      },
      {
        title: 'ENgrid Visualization',
        href: '/docs/v2/visualizing-engrid-grids',
      },
      {
        title: 'Page Template Example',
        href: '/docs/v2/engrid-page-template-example',
      },
      {
        title: 'Template Scaffolding Checklist',
        href: '/docs/v2/engrid-template-scaffolding-checklist',
      },
      {
        title: 'Core ENgrid Functions',
        href: '/docs/v2/engrid-core-functions',
      },
      {
        title: 'Debug Tools',
        href: '/docs/v2/debug-tools',
      },
      {
        title: 'Contributing to ENgrid',
        href: '/docs/v2/contributing-to-engrid',
      },
      {
        title: 'Submitting Pull Requests',
        href: '/docs/v2/upstream-pull-requests',
      },
      {
        title: 'Upgrading from engrid-common',
        href: '/docs/v2/upgrading-from-engrid-common',
      },
      {
        title: '4Site SOP: ENgrid Development & Code Deployment',
        href: '/docs/v2/4site-sop-engrid-development-code-deployment',
      },
    ],
  },
  {
    title: 'Form Features',
    links: [
      {
        title: 'Auto-Fill & Smart Defaults',
        href: '/docs/v2/auto-fill-smart-defaults',
      },
      {
        title: 'Form Field Enhancements',
        href: '/docs/v2/form-field-enhancements',
      },
      {
        title: 'Form Validation',
        href: '/docs/v2/form-validation',
      },
      {
        title: 'Country Redirect & Disable Controls',
        href: '/docs/v2/country-redirect-controls',
      },
      {
        title: 'International Addresses',
        href: '/docs/v2/international-form-addresses',
      },
      {
        title: 'TidyContact Integration',
        href: '/docs/v2/tidycontact',
      },
      {
        title: 'Dynamic Content based on URL arguments',
        href: '/docs/v2/dynamic-content-from-url-arguments',
      },
      {
        title: 'Embed / iFrame',
        href: '/docs/v2/embedding-engrid',
      },
    ],
  },
  {
    title: 'All Pages',
    links: [
      {
        title: 'Data & URL Parameters',
        href: '/docs/v2/data-and-url-parameters',
      },
      {
        title: 'Click to Expand Helper Classes',
        href: '/docs/v2/click-to-expand',
      },
      {
        title: 'Show/Hide Radio Checkboxes',
        href: '/docs/v2/show-hide-radio-checkboxes',
      },
      {
        title: 'Media Attribution',
        href: '/docs/v2/media-attribution',
      },
      {
        title: 'Replace Banner with Background',
        href: '/docs/v2/replace-banner-with-background',
      },
      {
        title: 'Page Backgrounds & Background Image Positioning',
        href: '/docs/v2/page-backgrounds',
      },
      {
        title: 'Conditional Content Helper Classes',
        href: '/docs/v2/conditional-content-helper-classes',
      },
      {
        title: 'Mobile CTA',
        href: '/docs/v2/mobile-cta',
      },
      { title: 'Welcome Back', href: '/docs/v2/welcome-back' },
    ],
  },
  {
    title: 'Donation Pages',
    links: [
      { title: 'Currency & Donation Amounts', href: '/docs/v2/currency-donation-amounts' },
      { title: 'Payment Methods & Digital Wallets', href: '/docs/v2/payment-methods-digital-wallets' },
      { title: 'Payment Security', href: '/docs/v2/payment-security' },
      { title: 'Preferred Payment Method', href: '/docs/v2/preferred-payment-method' },
      { title: 'Live Variables', href: '/docs/v2/live-variables' },
      { title: 'Custom Premium', href: '/docs/v2/custom-premium' },
      { title: 'Upsells', href: '/docs/v2/upsells' },
      { title: 'Embedded Ecard', href: '/docs/v2/embedded-ecard' },
      { title: 'Donor Receipting', href: '/docs/v2/donation-receipting' },
    ],
  },
  {
    title: 'Other Page-Specific Features',
    links: [
      { title: 'Advocacy & Email-to-Target', href: '/docs/v2/advocacy-features' },
      { title: 'Event Tickets', href: '/docs/v2/event-tickets' },
      { title: 'Supporter Hub', href: '/docs/v2/supporter-hub' },
    ],
  },
  {
    title: 'Advanced Features',
    links: [
      { title: 'Loader', href: '/docs/v2/loader' },
      { title: 'Progress Bar', href: '/docs/v2/progress-bar' },
      { title: 'Ticker', href: '/docs/v2/ticker' },
      { title: 'Page Background Slideshows', href: '/docs/v2/page-background-rotation' },
      { title: 'Custom Lightboxes', href: '/docs/v2/custom-lightboxes' },
      { title: 'Iframe Queue', href: '/docs/v2/iframe-queue' },
      { title: 'Opt-In Ladder', href: '/docs/v2/opt-in-ladder' },
      { title: 'Post-Donation Donation', href: '/docs/v2/post-donation-embed' },
      { title: 'Remember Me', href: '/docs/v2/remember-me' },
      { title: 'Multi-step Forms', href: '/docs/v2/single-page-multistep' },
      { title: 'Exit Intent Lightbox', href: '/docs/v2/exit-intent-lightbox' },
      { title: 'Homepage Takeover', href: '/docs/v2/homepage-takeover' },
      { title: 'Sticky NSG', href: '/docs/v2/sticky-nsg' },
      { title: 'Sticky Pre-population', href: '/docs/v2/sticky-prepopulation' },
    ],
  },
  {
    title: 'Analytics',
    links: [
      {
        title: 'GTM Data Layer',
        href: '/docs/v2/gtm-datalayer',
      },
    ],
  },
  {
    title: 'Cookies & Session Storage',
    links: [
      {
        title: 'Cookies',
        href: '/docs/v2/cookies',
      },
      {
        title: 'Session Storage',
        href: '/docs/v2/session-storage',
      },
    ],
  },
  {
    title: 'WordPress Promotions Plugin',
    links: [
      {
        title: 'Overview',
        href: '/docs/v2/wordpress-promotions-plugin-overview',
      },
    ],
  },
  {
    title: 'AdBlocker Helper Script',
    links: [
      {
        title: 'Uncovering AdBlockers',
        href: '/docs/v2/adblocker-helper-script',
      },
    ],
  },
  {
    title: 'Native EN',
    links: [
      {
        title: 'ENgrid vs. Native EN Features',
        href: '/docs/v2/engrid-vs-native-en',
      },
      {
        title: 'Transaction Field Values',
        href: '/docs/v2/transaction-field-values',
      },
      {
        title: 'Multivariate and A/B Testing',
        href: '/docs/v2/native-testing',
      },
    ],
  },
  {
    title: 'Components',
    links: [
      { title: 'All components', href: '/docs/v2/components' },
      {
        title: 'A11y',
        href: '/docs/v2/form-field-enhancements#accessibility-a11y'
      },
      {
        title: 'AddNameToMessage',
        href: '/docs/v2/advocacy-features#add-name-to-message',
      },
      {
        title: 'Advocacy',
        href: '/docs/v2/advocacy-features#advocacy',
      },
      {
        title: 'AmountLabel',
        href: '/docs/v2/currency-donation-amounts#amount-label',
      },
      {
        title: 'ApplePay',
        href: '/docs/v2/payment-methods-digital-wallets#apple-pay',
      },
      {
        title: 'AutoCountrySelect',
        href: '/docs/v2/auto-fill-smart-defaults#auto-country-select',
      },
      {
        title: 'AutoYear',
        href: '/docs/v2/auto-fill-smart-defaults#auto-year',
      },
      {
        title: 'Autocomplete',
        href: '/docs/v2/form-field-enhancements#autocomplete',
      },
      {
        title: 'Autosubmit',
        href: '/docs/v2/auto-fill-smart-defaults#autosubmit',
      },
      {
        title: 'BrandHTML',
        href: '/docs/v2/visualizing-engrid-grids'
      },
      {
        title: 'CapitalizeFields',
        href: '/docs/v2/form-field-enhancements#capitalize-fields',
      },
      {
        title: 'CheckboxLabel',
        href: '/docs/v2/form-field-enhancements#checkbox-label',
      },
      {
        title: 'ClickToExpand',
        href: '/docs/v2/click-to-expand',
      },
      {
        title: 'Cookie',
        href: '/docs/v2/cookies#cookie-utilities',
      },
      {
        title: 'CountryDisable',
        href: '/docs/v2/country-redirect-controls#country-disable',
      },
      {
        title: 'CountryRedirect',
        href: '/docs/v2/country-redirect-controls#country-redirect',
      },
      {
        title: 'CustomCurrency',
        href: '/docs/v2/currency-donation-amounts#custom-currency',
      },
      {
        title: 'CustomPremium',
        href: '/docs/v2/custom-premium',
      },
      {
        title: 'DataAttributes',
        href: '/docs/v2/data-and-url-parameters#data-attributes',
      },
      {
        title: 'DataHide',
        href: '/docs/v2/data-and-url-parameters#data-hide',
      },
      {
        title: 'DataLayer',
        href: '/docs/v2/gtm-datalayer',
      },
      {
        title: 'DataReplace',
        href: '/docs/v2/data-and-url-parameters#data-replace',
      },
      {
        title: 'DebugHiddenFields',
        href: '/docs/v2/debug-tools#debug-hidden-fields',
      },
      {
        title: 'DebugPanel',
        href: '/docs/v2/debug-tools#debug-panel',
      },
      {
        title: 'Deprecated',
        href: '/docs/v2/deprecated',
      },
      {
        title: 'DigitalWallets',
        href: '/docs/v2/payment-methods-digital-wallets#digital-wallets',
      },
      {
        title: 'EcardToTarget',
        href: '/docs/v2/advocacy-features#ecard-to-target',
      },
      {
        title: 'EmbeddedEcard',
        href: '/docs/v2/embedded-ecard',
      },
      {
        title: 'ENValidators',
        href: '/docs/v2/form-validation#en-custom-validators',
      },
      {
        title: 'ENGrid',
        href: '/docs/v2/engrid-core-functions',
      },
      {
        title: 'EventTickets',
        href: '/docs/v2/event-tickets',
      },
      {
        title: 'ExitIntentLightbox',
        href: '/docs/v2/exit-intent-lightbox',
      },
      {
        title: 'ExpandRegionName',
        href: '/docs/v2/expand-region-name',
      },
      {
        title: 'FastFormFill',
        href: '/docs/v2/remember-me'
      },
      {
        title: 'FrequencyUpsellModal',
        href: '/docs/v2/upsells#donation-frequency-lightbox',
      },
      {
        title: 'FrequencyUpsell',
        href: '/docs/v2/upsells#donation-frequency-lightbox',
      },
      {
        title: 'FreshAddress',
        href: '/docs/v2/form-validation#fresh-address-email-validation',
      },
      {
        title: 'GiveBySelect',
        href: '/docs/v2/payment-methods-digital-wallets#give-by-select',
      },
      {
        title: 'IFrame',
        href: '/docs/v2/embedding-engrid',
      },
      {
        title: 'IframeQueue',
        href: '/docs/v2/iframe-queue',
      },
      {
        title: 'InputHasValueAndFocus',
        href: '/docs/v2/form-field-enhancements#input-has-value-and-focus',
      },
      {
        title: 'InputPlaceholders',
        href: '/docs/v2/form-field-enhancements#input-placeholders',
      },
      {
        title: 'LiveCurrency',
        href: '/docs/v2/currency-donation-amounts#live-currency',
      },
      {
        title: 'LiveFrequency',
        href: '/docs/v2/currency-donation-amounts#live-frequency',
      },
      {
        title: 'LiveVariables',
        href: '/docs/v2/live-variables',
      },
      {
        title: 'Loader',
        href: '/docs/v2/loader',
      },
      {
        title: 'Logger',
        href: '/docs/v2/debug-tools#logger',
      },
      {
        title: 'MediaAttribution',
        href: '/docs/v2/media-attribution',
      },
      {
        title: 'MinMaxAmount',
        href: '/docs/v2/currency-donation-amounts#min-max-amount',
      },
      {
        title: 'MobileCTA',
        href: '/docs/v2/mobile-cta',
      },
      {
        title: 'Modal',
        href: '/docs/v2/custom-lightboxes',
      },
      {
        title: 'Neverbounce',
        href: '/docs/v2/form-validation#never-bounce-email-validation',
      },
      {
        title: 'OptinLadder',
        href: '/docs/v2/opt-in-ladder',
      },
      {
        title: 'OtherAmount',
        href: '/docs/v2/currency-donation-amounts#other-amount',
      },
      {
        title: 'PageBackgroundRotation',
        href: '/docs/v2/page-background-rotation',
      },
      {
        title: 'PageBackground',
        href: '/docs/v2/page-backgrounds',
      },
      {
        title: 'PostDonationEmbed',
        href: '/docs/v2/post-donation-embed',
      },
      {
        title: 'PostalCodeValidator',
        href: '/docs/v2/form-validation#us-postal-code-validator',
      },
      {
        title: 'PreferredPaymentMethod',
        href: '/docs/v2/preferred-payment-method',
      },
      {
        title: 'PremiumGift',
        href: '/docs/v2/custom-premium',
      },
      {
        title: 'ProgressBar',
        href: '/docs/v2/progress-bar',
      },
      {
        title: 'RememberMe',
        href: '/docs/v2/remember-me',
      },
      {
        title: 'RequiredIfVisible',
        href: '/docs/v2/form-field-enhancements#input-required-visibility',
      },
      {
        title: 'SetAttr',
        href: '/docs/v2/data-and-url-parameters#set-attribute',
      },
      {
        title: 'SetRecurrFreq',
        href: '/docs/v2/currency-donation-amounts#set-recurrence-frequency',
      },
      {
        title: 'ShowHideRadioCheckboxes',
        href: '/docs/v2/show-hide-radio-checkboxes',
      },
      {
        title: 'ShowIfAmount',
        href: '/docs/v2/currency-donation-amounts#show-if-amount',
      },
      {
        title: 'ShowIfPresent',
        href: '/docs/v2/conditional-content-helper-classes#hide-show-based-on-presence-of-question',
      },
      {
        title: 'SkipLink',
        href: '/docs/v2/skip-link',
      },
      {
        title: 'SrcDefer',
        href: '/docs/v2/deferred-asset-loading',
      },
      {
        title: 'StripeFinancialConnections',
        href: '/docs/v2/payment-security#stripe-financial-connections',
      },
      {
        title: 'SupporterHub',
        href: '/docs/v2/supporter-hub',
      },
      {
        title: 'SwapAmounts',
        href: '/docs/v2/currency-donation-amounts#swap-amounts',
      },
      {
        title: 'ThankYouPageConditionalContent',
        href: '/docs/v2/show-hide-radio-checkboxes'
      },
      {
        title: 'Ticker',
        href: '/docs/v2/ticker',
      },
      {
        title: 'TidyContact',
        href: '/docs/v2/tidycontact',
      },
      {
        title: 'TranslateFields',
        href: '/docs/v2/international-form-addresses',
      },
      {
        title: 'UniversalOptIn',
        href: '/docs/v2/form-field-enhancements#universal-opt-in',
      },
      {
        title: 'UpsellCheckbox',
        href: '/docs/v2/upsells#donation-upsell-checkbox',
      },
      {
        title: 'UpsellLightbox',
        href: '/docs/v2/upsells#donation-one-time-upsell-lightbox',
      },
      {
        title: 'UrlParamsToBodyAttrs',
        href: '/docs/v2/data-and-url-parameters#url-parameters-to-body-attributes',
      },
      {
        title: 'UrlToForm',
        href: '/docs/v2/data-and-url-parameters#url-to-form',
      },
      {
        title: 'UsOnlyForm',
        href: '/docs/v2/country-redirect-controls#us-only-form',
      },
      {
        title: 'Version',
        href: '/docs/v2/version',
      },
      {
        title: 'VGS',
        href: '/docs/v2/payment-security#vgs-very-good-security',
      },
      {
        title: 'WelcomeBack',
        href: '/docs/v2/welcome-back',
      }
    ]
  },
  {
    title: 'Marketing Tools',
    links: [
      { title: 'Overview', href: '/docs/v2/marketing-tools-overview' },
      { title: 'Template', href: '/docs/v2/marketing-tools-template' },
      {
        title: 'Reference Emails',
        href: '/docs/v2/marketing-tools-reference-emails',
      },
      { title: 'Blocks', href: '/docs/v2/marketing-tools-blocks' },
      {
        title: 'Building an Email Broadcast',
        href: '/docs/v2/marketing-tools-building-an-email-broadcast',
      },
      {
        title: 'Updating Variable Replacements',
        href: '/docs/v2/marketing-tools-updating-variable-replacements',
      },
      {
        title: 'Coding New Blocks',
        href: '/docs/v2/marketing-tools-coding-new-blocks',
      },
    ],
  }
]

const componentsHome = '/docs/v2/components'

// Pages that show a breadcrumb back to the components home: every page linked
// from the "Components" section above, plus the ones that only have a card on
// the components home.
const componentPages = new Set([
  ...navigation
    .find((section) => section.title === 'Components')
    .links.map((link) => link.href.split('#')[0]),
  '/docs/v2/sticky-nsg',
  '/docs/v2/sticky-prepopulation',
])
componentPages.delete(componentsHome)

function GitHubIcon(props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" />
    </svg>
  )
}

function Header({ navigation }) {
  let [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={clsx(
        'sticky top-0 z-50 flex flex-none flex-wrap items-center justify-between bg-white px-4 py-5 shadow-md shadow-slate-900/5 transition duration-500 dark:shadow-none sm:px-6 lg:px-8',
        isScrolled
          ? 'dark:bg-slate-900/95 dark:backdrop-blur dark:[@supports(backdrop-filter:blur(0))]:bg-slate-900/75'
          : 'dark:bg-transparent'
      )}
    >
      <div className="mr-6 flex lg:hidden">
        <MobileNavigation navigation={navigation} />
      </div>
      <div className="relative flex flex-grow basis-0 items-center">
        <Link href="/" aria-label="Home page">
          <Logomark className="h-9 w-9 lg:hidden" />
          <Logo className="hidden h-9 w-auto fill-slate-700 dark:fill-sky-100 lg:block" />
        </Link>
      </div>
      <div className="-my-5 mr-6 sm:mr-8 md:mr-0">
        <Search />
      </div>
      <div className="relative flex basis-0 justify-end gap-6 sm:gap-8 md:flex-grow">
        <ThemeSelector className="relative z-10" />
        <Link
          href="https://github.com/4site-interactive-studios/engrid"
          className="group"
          aria-label="GitHub"
        >
          <GitHubIcon className="h-6 w-6 fill-slate-400 group-hover:fill-slate-500 dark:group-hover:fill-slate-300" />
        </Link>
      </div>
    </header>
  )
}

function useTableOfContents(tableOfContents) {
  let [currentSection, setCurrentSection] = useState(tableOfContents[0]?.id)

  let getHeadings = useCallback((tableOfContents) => {
    return tableOfContents
      .flatMap((node) => [node.id, ...node.children.map((child) => child.id)])
      .map((id) => {
        let el = document.getElementById(id)
        if (!el) return

        let style = window.getComputedStyle(el)
        let scrollMt = parseFloat(style.scrollMarginTop)

        let top = window.scrollY + el.getBoundingClientRect().top - scrollMt
        return { id, top }
      })
  }, [])

  useEffect(() => {
    if (tableOfContents.length === 0) return
    let headings = getHeadings(tableOfContents)
    function onScroll() {
      let top = window.scrollY
      let current = headings[0].id
      for (let heading of headings) {
        if (top >= heading.top) {
          current = heading.id
        } else {
          break
        }
      }
      setCurrentSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [getHeadings, tableOfContents])

  return currentSection
}

export function Layout({
  children,
  title,
  tableOfContents,
  isMarkdoc = false,
}) {
  let router = useRouter()
  let isHomePage = router.pathname === '/'
  let isComponentPage = componentPages.has(router.pathname)
  let allLinks = navigation.flatMap((section) => section.links)
  let linkIndex = allLinks.findIndex((link) => link.href === router.pathname)
  let previousPage = linkIndex > -1 ? allLinks[linkIndex - 1] : null
  let nextPage = linkIndex > -1 ? allLinks[linkIndex + 1] : null
  let section = navigation.find((section) =>
    section.links.find((link) => link.href === router.pathname)
  )
  let currentSection = useTableOfContents(tableOfContents)

  function isActive(section) {
    if (section.id === currentSection) {
      return true
    }
    if (!section.children) {
      return false
    }
    return section.children.findIndex(isActive) > -1
  }

  return (
    <>
      <Header navigation={navigation} />

      {isHomePage && <Hero />}

      <div className="relative mx-auto flex w-full max-w-8xl flex-auto justify-center sm:px-2 lg:px-8 xl:px-12">
        <div className="hidden lg:relative lg:block lg:flex-none">
          <div className="absolute inset-y-0 right-0 w-[50vw] bg-slate-50 dark:hidden" />
          <div className="absolute bottom-0 right-0 top-16 hidden h-12 w-px bg-gradient-to-t from-slate-800 dark:block" />
          <div className="absolute bottom-0 right-0 top-28 hidden w-px bg-slate-800 dark:block" />
          <div className="sticky top-[4.75rem] -ml-0.5 h-[calc(100vh-4.75rem)] w-64 overflow-y-auto overflow-x-hidden py-16 pl-0.5 pr-8 xl:w-72 xl:pr-16">
            <Navigation navigation={navigation} />
          </div>
        </div>
        <div className="min-w-0 max-w-2xl flex-auto px-4 py-16 lg:max-w-none lg:pl-8 lg:pr-0 xl:px-16">
          {isMarkdoc ? (
            <article>
              {isComponentPage && (
                <Breadcrumbs
                  items={[{ title: 'All components', href: componentsHome }]}
                  current={title}
                />
              )}
              {(title || section) && (
                <header className="mb-9 space-y-1">
                  {section && !isComponentPage && (
                    <p className="font-display text-sm font-medium text-sky-500">
                      {section.title}
                    </p>
                  )}
                  {title && (
                    <h1 className="font-display text-3xl tracking-tight text-slate-900 dark:text-white">
                      {title}
                    </h1>
                  )}
                </header>
              )}
              <Prose>{children}</Prose>
            </article>
          ) : (
            children
          )}
          {(previousPage || nextPage) && (
            <dl className="mt-12 flex border-t border-slate-200 pt-6 dark:border-slate-800">
              {previousPage && (
                <div>
                  <dt className="font-display text-sm font-medium text-slate-900 dark:text-white">
                    Previous
                  </dt>
                  <dd className="mt-1">
                    <Link
                      href={previousPage.href}
                      className="text-base font-semibold text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300"
                    >
                      <span aria-hidden="true">&larr;</span>{' '}
                      {previousPage.title}
                    </Link>
                  </dd>
                </div>
              )}
              {nextPage && (
                <div className="ml-auto text-right">
                  <dt className="font-display text-sm font-medium text-slate-900 dark:text-white">
                    Next
                  </dt>
                  <dd className="mt-1">
                    <Link
                      href={nextPage.href}
                      className="text-base font-semibold text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300"
                    >
                      {nextPage.title} <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </dd>
                </div>
              )}
            </dl>
          )}
        </div>
        {isMarkdoc && (
          <div className="hidden xl:sticky xl:top-[4.75rem] xl:-mr-6 xl:block xl:h-[calc(100vh-4.75rem)] xl:flex-none xl:overflow-y-auto xl:py-16 xl:pr-6">
            <nav aria-labelledby="on-this-page-title" className="w-56">
              {tableOfContents.length > 0 && (
                <>
                  <h2
                    id="on-this-page-title"
                    className="font-display text-sm font-medium text-slate-900 dark:text-white"
                  >
                    On this page
                  </h2>
                  <ol role="list" className="mt-4 space-y-3 text-sm">
                    {tableOfContents.map((section) => (
                      <li key={section.id}>
                        <h3>
                          <Link
                            href={`#${section.id}`}
                            className={clsx(
                              isActive(section)
                                ? 'text-sky-500'
                                : 'font-normal text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
                            )}
                          >
                            {section.title}
                          </Link>
                        </h3>
                        {section.children.length > 0 && (
                          <ol
                            role="list"
                            className="mt-2 space-y-3 pl-5 text-slate-500 dark:text-slate-400"
                          >
                            {section.children.map((subSection) => (
                              <li key={subSection.id}>
                                <Link
                                  href={`#${subSection.id}`}
                                  className={
                                    isActive(subSection)
                                      ? 'text-sky-500'
                                      : 'hover:text-slate-600 dark:hover:text-slate-300'
                                  }
                                >
                                  {subSection.title}
                                </Link>
                              </li>
                            ))}
                          </ol>
                        )}
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </>
  )
}
