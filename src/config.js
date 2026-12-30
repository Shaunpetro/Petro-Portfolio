// src/config.js: public settings. No secrets here.
// Set PUBLIC_FORM_URL in the .env file to the Apps Script Web app URL (DEV-GUIDE part 7). Empty means the form sends by WhatsApp.
export const FORM_URL = import.meta.env.PUBLIC_FORM_URL || '';
export const SITE_URL = 'https://portfolio.petromalamule.workers.dev';
export const CONTACT = {
  // Set PUBLIC_CONTACT_EMAIL in the .env file on your PC (DEV-GUIDE section C). Empty means WhatsApp is used.
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || '',
  whatsapp: 'https://wa.me/27813877744',
  github: 'https://github.com/shaunpetro',
  x: 'https://x.com/PetroMalamule',
  facebook: 'https://www.facebook.com/shaun.mckoy',
};
