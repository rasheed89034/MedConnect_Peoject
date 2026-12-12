// ---------- CNIC helpers (Pakistan national ID: 13 digits, format 12345-1234567-1) ----------

export const cnicDigits = (value = '') => String(value).replace(/\D/g, '').slice(0, 13);

// Formats while typing: 3730112345671 -> 37301-1234567-1
export function formatCnic(value = '') {
  const d = cnicDigits(value);
  if (d.length <= 5) return d;
  if (d.length <= 12) return `${d.slice(0, 5)}-${d.slice(5)}`;
  return `${d.slice(0, 5)}-${d.slice(5, 12)}-${d.slice(12)}`;
}

export const isValidCnic = (value = '') => cnicDigits(value).length === 13;

// Masks everything except the last 3 digits: *****-*******-1
export function maskCnic(value = '') {
  const d = cnicDigits(value);
  if (d.length !== 13) return 'Not provided';
  return `*****-*******-${d.slice(12)}`;
}

// ---------- WhatsApp helpers ----------

// Turns "0300 1234567", "+92 300 1234567", "3001234567" into "923001234567".
// Returns '' when the number is too short to be valid.
export function normalizePhone(raw = '') {
  let d = String(raw).replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  else if (d.startsWith('0')) d = `92${d.slice(1)}`;
  else if (d.length === 10 && d.startsWith('3')) d = `92${d}`;
  return d.length >= 10 && d.length <= 15 ? d : '';
}

// Opens a WhatsApp chat (app or WhatsApp Web) with a pre-filled message.
// Returns '' if the phone number is not usable.
export function buildWhatsAppLink(phone, text = '') {
  const number = normalizePhone(phone);
  if (!number) return '';
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
