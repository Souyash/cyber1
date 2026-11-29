/*
 * TrapsDetect site settings. Edit this file to connect forms and chat to your own services.
 *
 * contactEndpoint: URL that receives the contact form (POST, multipart form data).
 *   Works out of the box with Formspree (https://formspree.io/f/xxxx), Getform, Basin,
 *   or your own API. Leave empty to only show the "Request received" message.
 *
 * chatEndpoint: URL that receives leads from the "Need help?" chat (same format).
 *   Point it at your CRM's form/webhook URL (Zoho, HubSpot, Freshsales, etc.).
 *
 * onLead(lead): optional function called with every lead ({ source, ...fields }).
 *   Use it to push leads into a CRM JavaScript SDK if you have one.
 *
 * onConsent(choice): optional function called when a visitor makes a cookie choice
 *   ({ value: 'all' | 'essential' | 'custom', prefs: { functional, analytics, marketing } }).
 *   Load analytics or marketing scripts here only when the visitor allowed them.
 */
window.TD_CONFIG = {
  contactEndpoint: '',
  chatEndpoint: '',
  onLead: null,
  onConsent: null
};
