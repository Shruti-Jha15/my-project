import React from 'react';
import { formatDate, formatTime } from '../utils';
import styles from './NoteCard.module.css';

function NoteCard({ note }) {
  return (
    <div className={styles.card}>
      <p className={styles.text}>{note.text}</p>
      <div className={styles.meta}>
        <span>{formatDate(note.createdAt)}</span>
        <span className={styles.dot}>•</span>
        <span>{formatTime(note.createdAt)}</span>
      </div>
    </div>
  );
}

export default NoteCard;
