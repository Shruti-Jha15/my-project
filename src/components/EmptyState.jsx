import React from 'react';
import styles from './EmptyState.module.css';

/* SVG illustration of people writing on a giant notepad */
function Illustration() {
  return (
    <svg
      viewBox="0 0 420 240"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svg}
      aria-hidden="true"
    >
      {/* Notebook */}
      <rect x="148" y="16" width="120" height="152" rx="5" fill="#F5DFA0" stroke="#c9a94a" strokeWidth="2" />
      {/* Green spine */}
      <rect x="145" y="16" width="14" height="152" rx="3" fill="#4a7c59" />
      {/* Spiral rings */}
      {[30, 50, 70, 90, 110, 130, 150].map((y) => (
        <circle key={y} cx="152" cy={y} r="5" fill="#fff" stroke="#4a7c59" strokeWidth="1.5" />
      ))}
      {/* Ruled lines */}
      {[54, 74, 94, 114, 134].map((y) => (
        <line key={y} x1="166" y1={y} x2="255" y2={y} stroke="#e0c870" strokeWidth="1.5" opacity="0.7" />
      ))}
      {/* Sparkles above notebook */}
      <path d="M200 10 L203 3 M215 14 L221 8 M186 12 L181 6" stroke="#87CEEB" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

      {/* ─── LEFT PERSON ─── */}
      <circle cx="88" cy="76" r="14" fill="#c17b5a" />
      <path d="M74 72 Q88 56 102 72" fill="#1a1a1a" />
      <rect x="78" y="91" width="20" height="50" rx="5" fill="#2e8b57" />
      {/* arm + pencil */}
      <line x1="78" y1="103" x2="132" y2="86" stroke="#2e8b57" strokeWidth="7" strokeLinecap="round" />
      <rect x="106" y="73" width="40" height="9" rx="2" fill="#FFCC00" transform="rotate(-22 106 73)" />
      <polygon points="142,65 155,70 143,79" fill="#e07020" />
      <rect x="106" y="73" width="10" height="9" rx="1.5" fill="#f9a8a8" transform="rotate(-22 106 73)" />
      {/* legs */}
      <rect x="78" y="139" width="9" height="34" rx="4" fill="#5b4080" />
      <rect x="89" y="139" width="9" height="34" rx="4" fill="#5b4080" />
      <ellipse cx="82" cy="174" rx="7" ry="4" fill="#2d1a0e" />
      <ellipse cx="93" cy="174" rx="7" ry="4" fill="#2d1a0e" />

      {/* ─── MIDDLE PERSON ─── */}
      <circle cx="204" cy="60" r="13" fill="#f5a98a" />
      <path d="M191 56 Q204 42 217 56" fill="#1a1a1a" />
      <circle cx="204" cy="46" r="7" fill="#1a1a1a" />
      <rect x="195" y="74" width="18" height="46" rx="4" fill="#1a1a5e" />
      <line x1="213" y1="83" x2="248" y2="54" stroke="#1a1a5e" strokeWidth="6" strokeLinecap="round" />
      <rect x="195" y="118" width="8" height="32" rx="3" fill="#3a2820" />
      <rect x="205" y="118" width="8" height="32" rx="3" fill="#3a2820" />

      {/* ─── RIGHT PERSON 1 (dark) ─── */}
      <circle cx="284" cy="64" r="13" fill="#c17b5a" />
      <path d="M271 60 Q284 46 297 60" fill="#222" />
      <rect x="275" y="78" width="18" height="46" rx="4" fill="#111" />
      <line x1="275" y1="88" x2="262" y2="104" stroke="#111" strokeWidth="6" strokeLinecap="round" />
      <rect x="275" y="122" width="8" height="30" rx="3" fill="#1a1a1a" />
      <rect x="285" y="122" width="8" height="30" rx="3" fill="#1a1a1a" />

      {/* ─── RIGHT PERSON 2 (red, carrying big pencil) ─── */}
      <circle cx="348" cy="74" r="13" fill="#f5c6a0" />
      <path d="M335 70 Q340 54 361 70 Q361 62 348 58 Q335 62 335 70" fill="#f0c030" />
      <rect x="335" y="88" width="18" height="44" rx="4" fill="#c0392b" />
      {/* big pencil */}
      <rect x="280" y="106" width="82" height="11" rx="3" fill="#FFCC00" transform="rotate(-8 280 106)" />
      <polygon points="358,99 372,104 360,114" fill="#e07020" />
      <rect x="280" y="106" width="12" height="11" rx="2" fill="#f9a8a8" transform="rotate(-8 280 106)" />
      <line x1="335" y1="100" x2="312" y2="110" stroke="#c0392b" strokeWidth="5" strokeLinecap="round" />
      <line x1="353" y1="100" x2="364" y2="106" stroke="#c0392b" strokeWidth="5" strokeLinecap="round" />
      <rect x="335" y="130" width="8" height="28" rx="3" fill="#2c1810" />
      <rect x="345" y="130" width="8" height="28" rx="3" fill="#2c1810" />
    </svg>
  );
}

function EmptyState() {
  return (
    <div className={styles.container}>
      <Illustration />
      <h2 className={styles.title}>Pocket Notes</h2>
      <p className={styles.subtitle}>
        Send and receive messages without keeping your phone online.
        <br />
        Use Pocket Notes on up to 4 linked devices and 1 mobile phone
      </p>
      <div className={styles.lockNote}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#555" aria-hidden="true">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
        </svg>
        end-to-end encrypted
      </div>
    </div>
  );
}

export default EmptyState;
