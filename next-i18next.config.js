module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  localePath: typeof window === 'undefined' ? require('path').resolve('./src/app/Localizable') : '/locales',
};
