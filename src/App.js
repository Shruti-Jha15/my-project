import React, { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import Sidebar from './components/Sidebar';
import NotesPanel from './components/NotesPanel';
import EmptyState from './components/EmptyState';
import CreateGroupModal from './components/CreateGroupModal';
import styles from './App.module.css';

function App() {
  /* ── Persisted state ── */
  const [groups, setGroups] = useLocalStorage('pn_groups', []);
  const [notesMap, setNotesMap] = useLocalStorage('pn_notes', {});

  /* ── Local UI state ── */
  const [activeGroupId, setActiveGroupId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isMobileNotesOpen, setIsMobileNotesOpen] = useState(false);

  /* ── Derived values ── */
  const activeGroup = groups.find((g) => g.id === activeGroupId) || null;
  const activeNotes = activeGroupId ? notesMap[activeGroupId] || [] : [];

  /* ── Handlers ── */
  const handleSelectGroup = (id) => {
    setActiveGroupId(id);
    setIsMobileNotesOpen(true);
  };

  const handleBack = () => {
    setIsMobileNotesOpen(false);
    setActiveGroupId(null);
  };

  const handleCreateGroup = ({ name, color }) => {
    const newGroup = {
      id: Date.now().toString(),
      name,
      color,
      createdAt: Date.now(),
    };
    setGroups((prev) => [...prev, newGroup]);
    // auto-select the new group
    setActiveGroupId(newGroup.id);
    setIsMobileNotesOpen(true);
  };

  const handleAddNote = (text) => {
    if (!activeGroupId) return;
    const now = Date.now();
    const newNote = {
      id: now.toString(),
      text,
      createdAt: now,
      updatedAt: now,
    };
    setNotesMap((prev) => ({
      ...prev,
      [activeGroupId]: [...(prev[activeGroupId] || []), newNote],
    }));
  };

  /* ── Render ── */
  return (
    <div className={styles.appWrapper}>
      <div
        className={`${styles.app} ${
          isMobileNotesOpen ? styles.mobileNotesOpen : ''
        }`}
      >
        {/* Sidebar */}
        <Sidebar
          groups={groups}
          activeGroupId={activeGroupId}
          onSelectGroup={handleSelectGroup}
          onAddGroup={() => setShowModal(true)}
        />

        {/* Main panel */}
        <main className={styles.main}>
          {activeGroup ? (
            <NotesPanel
              group={activeGroup}
              notes={activeNotes}
              onAddNote={handleAddNote}
              onBack={handleBack}
            />
          ) : (
            <EmptyState />
          )}
        </main>
      </div>

      {/* Create group modal */}
      {showModal && (
        <CreateGroupModal
          existingGroups={groups}
          onClose={() => setShowModal(false)}
          onCreate={handleCreateGroup}
        />
      )}
    </div>
  );
}

export default App;
