// Small helpers that turn plain text typed in the admin panel into styled HTML.

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Simple Icons slug, e.g. "Next.js" -> "nextdotjs", "Tailwind CSS" -> "tailwindcss" */
export const iconSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/\+/g, 'plus')
    .replace(/\./g, 'dot')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]/g, '');

export const techIconUrl = (name: string) => `https://cdn.simpleicons.org/${iconSlug(name)}`;

export const techChip = (name: string) =>
  `<span class="tech"><span class="ti" style="--i:url('${techIconUrl(name)}')"></span>${esc(name)}</span>`;

/** **bold**, {{Tech}} chips, [text](url) links */
export function rich(text: string | null | undefined): string {
  if (!text) return '';
  let s = esc(text);
  s = s.replace(/\{\{([^}]+)\}\}/g, (_, n) => techChip(n.trim()));
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\((https?:[^)\s]+|\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
  return s;
}

export const paragraphs = (text: string | null | undefined) =>
  (text || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export const domainOf = (url?: string | null) => {
  if (!url) return '';
  try { return new URL(url).host.replace(/^www\./, ''); } catch { return url; }
};

/** YouTube / Vimeo link -> embeddable URL */
export function embedUrl(url?: string | null) {
  if (!url) return '';
  const yt = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return '';
}
