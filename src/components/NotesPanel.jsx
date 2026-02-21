import React, { useState, useRef, useEffect } from 'react';
import { getInitials } from '../utils';
import NoteCard from './NoteCard';
import styles from './NotesPanel.module.css';

/* Send-arrow icon */
function SendIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"
        fill={active ? '#4b4acf' : '#ccc'}
        style={{ transition: 'fill 0.15s' }}
      />
    </svg>
  );
}

function NotesPanel({ group, notes, onAddNote, onBack }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);
  const notesEndRef = useRef(null);

  /* Scroll to latest note whenever notes change */
  useEffect(() => {
    notesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [notes]);

  /* Auto-resize textarea */
  const handleInput = (e) => {
    setText(e.target.value);
    const ta = textareaRef.current;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
  };

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const hasText = text.trim().length > 0;

  return (
    <div className={styles.panel}>
      {/* Header */}
      <header className={styles.header}>
        {/* Back arrow — visible on mobile */}
        <button
          className={styles.backBtn}
          onClick={onBack}
          aria-label="Go back"
        >
          &#8592;
        </button>
        <div
          className={styles.headerAvatar}
          style={{ background: group.color }}
        >
          {getInitials(group.name)}
        </div>
        <h2 className={styles.headerTitle}>{group.name}</h2>
      </header>

      {/* Notes scroll area */}
      <div className={styles.notesArea}>
        {notes.length === 0 && (
          <p className={styles.emptyHint}>No notes yet. Start typing below!</p>
        )}
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
        <div ref={notesEndRef} />
      </div>

      {/* Input bar */}
      <div className={styles.inputBar}>
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          placeholder="Enter your text here..........."
          value={text}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          rows={1}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={!hasText}
          aria-label="Send note"
          title="Send note"
        >
          <SendIcon active={hasText} />
        </button>
      </div>
    </div>
  );
}

export default NotesPanel;
