import React from 'react';
import { getInitials } from '../utils';
import styles from './Sidebar.module.css';

function Sidebar({ groups, activeGroupId, onSelectGroup, onAddGroup }) {
  return (
    <aside className={styles.sidebar}>
      {/* Sticky heading */}
      <h1 className={styles.heading}>Pocket Notes</h1>

      {/* Scrollable groups list */}
      <div className={styles.list}>
        {groups.map((group) => (
          <button
            key={group.id}
            className={`${styles.groupItem} ${
              group.id === activeGroupId ? styles.active : ''
            }`}
            onClick={() => onSelectGroup(group.id)}
          >
            <div
              className={styles.avatar}
              style={{ background: group.color }}
            >
              {getInitials(group.name)}
            </div>
            <span className={styles.groupName}>{group.name}</span>
          </button>
        ))}
      </div>

      {/* Sticky FAB */}
      <div className={styles.fabWrap}>
        <button
          className={styles.fab}
          onClick={onAddGroup}
          title="Create new group"
          aria-label="Create new group"
        >
          +
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
