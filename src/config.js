// src/config.js: public settings. No secrets here. Paste the Apps Script Web app URL between the quotes (DEV-GUIDE section H).
export const FORM_URL = '';
export const SITE_URL = 'https://petro.malamule.workers.dev';
export const CONTACT = {
  // Set PUBLIC_CONTACT_EMAIL in the .env file on your PC (DEV-GUIDE section C). Empty means WhatsApp is used.
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || '',
  whatsapp: 'https://wa.me/27813877744',
  github: 'https://github.com/shaunpetro',
  x: 'https://x.com/PetroMalamule',
  facebook: 'https://www.facebook.com/shaun.mckoy',
};
