/**
 * Returns up to 2 uppercase initials from a group name.
 * Examples:
 *   "My Notes"       → "MN"
 *   "Javascript grp" → "JG"
 *   "Journal"        → "JO"   (single word → first 2 chars)
 */
export function getInitials(name) {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
}

/**
 * Format a timestamp as "9 Mar 2023"
 */
export function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Format a timestamp as "10:10 AM"
 */
export function formatTime(ts) {
  return new Date(ts)
    .toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
    .toUpperCase();
}

/** Available group colours (matching the Figma design) */
export const GROUP_COLORS = [
  '#B38BFA',
  '#FF79F2',
  '#43E6FC',
  '#F19576',
  '#0047FF',
  '#6691FF',
];
