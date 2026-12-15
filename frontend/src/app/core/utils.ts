import { environment } from '../../environments/environment';

/** URL exploitable d'une image : absolue (http...), /uploads/... (backend) ou chemin relatif. */
export function assetUrl(url?: string): string {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  if (url.startsWith('/uploads/')) return environment.apiUrl + url;
  return url;
}

/** Numero WhatsApp international sans separateurs, ex. +216 98 000 000 -> 21698000000 */
export function whatsappNumber(raw?: string): string {
  if (!raw) return '';
  const digits = raw.replace(/\D/g, '');
  // Les numeros tunisiens saisis sans indicatif (8 chiffres) recoivent +216.
  return digits.length === 8 ? '216' + digits : digits;
}

export function whatsappLink(raw?: string, message = 'Bonjour, je souhaite prendre rendez-vous au cabinet dentaire.'): string {
  const n = whatsappNumber(raw);
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(message)}` : '#';
}

export function telLink(raw?: string): string {
  return raw ? `tel:${raw.replace(/[^\d+]/g, '')}` : '#';
}

export function mapsEmbedUrl(query?: string): string {
  const q = encodeURIComponent(query || 'Tunis');
  return `https://maps.google.com/maps?q=${q}&output=embed`;
}

export function mapsDirectionsUrl(query?: string): string {
  const q = encodeURIComponent(query || 'Tunis');
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

export function formatDateTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
export function initials(name?: string): string {
  return (name || '?').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}
