/**
 * Paperclip web paywall settings.
 * Unlock codes and the admin login are stored as SHA-256 hashes only; the
 * readable codes live in website/unlock-codes.local.txt, which is never deployed.
 */
window.PAPERCLIP_PAYPAL = {
  appName: 'Paperclip (Web)',
  priceLabel: '$4.99 USD',
  amount: '4.99',
  paypalMeUrl: 'https://paypal.me/innovatorgeneration/4.99',
  contactEmail: 'zub165@yahoo.com',
  storageKey: 'paperclip_web_paid_v1',
  appPath: '/paperclip/app/',
  unlockCodeHashes: [
    '610b824106722dae87104b795da7e75a61682f7ba39c69b451279c5878669575',
    'ebe9c9b8fc69dacea332007f8f09366fe798b91c3bb83596184e868ee724babd',
    '72edcfbf17c8f7cf8d572e044935fc6c37da47af95df4e5260039423e3fa63fc',
    'd9466310443184bc5ae91ee84a0d256cf4f4863340136af9555091205f29e8cc',
    'c2c1119951f31fc2cbcd8754edb62d129b5f3affa816dafbdafcbc439b0b170a',
    'b63b89bd81a41e03139c665d1d7f3d390f55f9f9c82491635560e2b538ac9d63',
    'a850ae3047e89f02954df39404937a957b0f23e23c0d7ac9c2c60f57681c0684',
    '6200e24b199fec0c8cb9cc8e5506f31752b53a2bbfeab93514c3d63c27f373af',
    '79483df78a92a425a09b9082f3354504646502f08fe6a5f2e5516c7d5f3ed288',
    '361831b0489f602e922497cd84b74f575887f9583f166598aabffbc15cee41a3',
  ],
  adminHash: '5f83e6bd265f15880efa9a82338a92e0f1dc760b0d99a48cf4c78e96429ef565',
};
