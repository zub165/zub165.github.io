/**
 * AI Time web app paywall. Unlock codes are stored as SHA-256 hashes only;
 * the plain codes live in the owner's private file (never commit them).
 */
window.AITIME_PAYPAL = {
  appName: 'AI Time (Web)',
  priceLabel: '$4.99 USD',
  currency: 'USD',
  amount: '4.99',

  paypalMeUrl: 'https://paypal.me/innovatorgeneration/4.99',
  clientId: '',

  unlockCodeHashes: [
    'c0061883e037a87bb98b02a865fba775ce8b66a91f5cd3819c380c6c44eadbfd',
    'db4df2630834bccee42c2731bdab52506da2f803b8c186f4f814f48b3a831da7',
    '795bfd14232cb0f0f99643b9e07382de2656cd90ccc20449ab8636d2ed1550a2',
  ],

  contactEmail: 'zub165@yahoo.com',
  storageKey: 'aitime_web_paid_v1',
  appPath: '/AI-TimeTable-Assistant/app/',
};
