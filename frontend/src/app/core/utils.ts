export function telLink(phone?: string): string { return 'tel:' + (phone || '').replace(/[^+0-9]/g, ''); }
export function whatsappLink(phone?: string, text?: string): string {
  const n = (phone || '').replace(/[^0-9]/g, '');
  const msg = encodeURIComponent(text || 'Bonjour, je souhaite prendre rendez-vous au cabinet dentaire.');
  return `https://wa.me/${n}?text=${msg}`;
}
export function mapsEmbedUrl(query?: string): string {
  return 'https://www.google.com/maps?q=' + encodeURIComponent(query || 'Tunis') + '&output=embed';
}
export function mapsDirectionsUrl(query?: string): string {
  return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(query || 'Tunis');
}
