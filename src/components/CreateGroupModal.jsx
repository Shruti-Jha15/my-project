import React, { useState, useEffect, useRef } from 'react';
import { GROUP_COLORS } from '../utils';
import styles from './CreateGroupModal.module.css';

function CreateGroupModal({ existingGroups, onClose, onCreate }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(GROUP_COLORS[0]);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const overlayRef = useRef(null);

  /* Auto-focus name input when modal opens */
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /* Close on outside click */
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  const handleCreate = () => {
    const trimmed = name.trim();

    if (trimmed.length < 2) {
      setError('Group name must be at least 2 characters.');
      return;
    }

    const duplicate = existingGroups.some(
      (g) => g.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      setError('A group with this name already exists.');
      return;
    }

    onCreate({ name: trimmed, color });
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCreate();
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      className={styles.overlay}
      ref={overlayRef}
      onClick={handleOverlayClick}
    >
      <div className={styles.modal} role="dialog" aria-modal="true">
        <h3 className={styles.title}>Create New group</h3>

        <div className={styles.field}>
          <label className={styles.label}>Group Name</label>
          <input
            ref={inputRef}
            className={`${styles.input} ${error ? styles.inputError : ''}`}
            type="text"
            placeholder="Enter group name"
            maxLength={40}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            onKeyDown={handleKeyDown}
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.colorRow}>
          <label className={styles.label}>Choose colour</label>
          <div className={styles.colorOptions}>
            {GROUP_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`${styles.colorDot} ${
                  color === c ? styles.colorSelected : ''
                }`}
                style={{ background: c }}
                onClick={() => setColor(c)}
                aria-label={`Select colour ${c}`}
              />
            ))}
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.createBtn} onClick={handleCreate}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateGroupModal;
