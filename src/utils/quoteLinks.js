import { COMPANY_INFO } from '../data/content';

export function buildQuoteMessage({ name = '', projectType = '', stonePreference = '', notes = '' } = {}) {
  const parts = ["Hello King's Marble & Granite, I would like to request a quote."];

  if (name.trim()) parts.push(`Name: ${name.trim()}`);
  if (projectType.trim()) parts.push(`Project: ${projectType.trim()}`);
  if (stonePreference.trim()) parts.push(`Material: ${stonePreference.trim()}`);
  if (notes.trim()) parts.push(`Notes: ${notes.trim()}`);

  return parts.join('\n');
}

export function getQuoteChannelLinks(details = {}) {
  const message = buildQuoteMessage(details);
  const subject = encodeURIComponent("Quote Request – King's Marble & Granite");
  const encodedBody = encodeURIComponent(message);

  return {
    callOfficeHref: `tel:${COMPANY_INFO.officePhoneRaw}`,
    callCellHref: `tel:${COMPANY_INFO.cellPhoneRaw}`,
    emailHref: `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${encodedBody}`,
    smsHref: `sms:${COMPANY_INFO.cellPhoneRaw}?body=${encodedBody}`,
    whatsappHref: `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodedBody}`,
  };
}
