# 📝 Pocket Notes

A minimal, full-featured note-taking app built with **React**. Organize your notes into named groups, add timestamped entries, and enjoy seamless persistence — everything survives a page reload.

---

## ✨ Features

- **Create note groups** — open a popup, pick a name and colour, and your group is ready instantly
- **Duplicate prevention** — groups with the same name (case-insensitive) are rejected
- **Auto-generated avatars** — every group displays a 2-letter initial badge derived from its name
- **Add notes freely** — write and save notes inside any group
- **Keyboard-first saving** — press `Enter` to send; `Shift + Enter` for a new line
- **Click-to-send button** — the send arrow activates (turns purple) only when there is text in the box
- **LocalStorage persistence** — all groups and notes are saved to the browser and restored on reload
- **Per-group note fetching** — switching groups instantly loads that group's notes
- **Metadata on every note** — each note stores `createdAt` and `updatedAt` timestamps, displayed as date and time
- **Responsive design** — adapts from desktop to mobile; on mobile, a back-arrow lets you return to the group list
- **Pixel-perfect UI** — faithfully reproduces the provided Figma design (light blue background, purple header, white note cards, dark-navy FAB)

---

## 🖥️ Screenshots

| Empty state | Groups list | Notes view | Create group modal |
|-------------|-------------|------------|--------------------|
| Light-blue landing screen with illustration | Sidebar with coloured group avatars | Chat-style white note cards | Inline name input + colour picker |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v14 or higher
- npm v6 or higher (comes with Node)

### Installation

```bash
# 1. Unzip the project
unzip pocket-notes-react.zip
cd pocket-notes

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app opens automatically at **http://localhost:3000** in your default browser.

### Production Build

```bash
npm run build
```

Outputs an optimised static bundle to the `build/` folder, ready to deploy on any static host (Netlify, Vercel, GitHub Pages, etc.).

---

## 🗂️ Project Structure

```
pocket-notes/
├── public/
│   └── index.html                  # HTML shell
├── src/
│   ├── components/
│   │   ├── CreateGroupModal.jsx     # Popup: group name + colour picker
│   │   ├── CreateGroupModal.module.css
│   │   ├── EmptyState.jsx          # Landing illustration shown before a group is selected
│   │   ├── EmptyState.module.css
│   │   ├── NoteCard.jsx            # Individual note bubble with date/time meta
│   │   ├── NoteCard.module.css
│   │   ├── NotesPanel.jsx          # Header + scrollable notes list + input bar
│   │   ├── NotesPanel.module.css
│   │   ├── Sidebar.jsx             # Group list + sticky FAB
│   │   └── Sidebar.module.css
│   ├── hooks/
│   │   └── useLocalStorage.js      # Generic hook for persisted state
│   ├── App.js                      # Root component — layout & state management
│   ├── App.module.css              # Full-screen layout styles
│   ├── index.js                    # React entry point
│   ├── index.css                   # Global reset & scrollbar styles
│   └── utils.js                    # getInitials(), formatDate(), formatTime(), GROUP_COLORS
└── package.json
```

---

## 🧩 Component Overview

### `App.js`
Root component. Owns all application state (`groups`, `notesMap`, `activeGroupId`) and passes down props and callbacks. Handles mobile panel switching.

### `Sidebar.jsx`
Displays the full list of groups. Each group item shows a coloured avatar and its name. The sticky `+` FAB at the bottom opens the create-group modal.

### `CreateGroupModal.jsx`
Modal dialog for creating a new group. Validates:
- Name must be **≥ 2 characters**
- Name must be **unique** (case-insensitive)
Closes when the user clicks outside the modal box.

### `NotesPanel.jsx`
Shown when a group is active. Contains:
- A purple header with the group avatar and name
- A scrollable area of `NoteCard` components
- A textarea + send button input bar

### `NoteCard.jsx`
Renders a single note as a white card, aligned to the right, with the note text and a `date • time` footer.

### `EmptyState.jsx`
Full-screen illustrated placeholder shown when no group is selected.

### `useLocalStorage.js`
Custom React hook that mirrors `useState` but syncs every update to `localStorage`, enabling automatic persistence across page reloads.

### `utils.js`
Pure helper functions:
| Function | Description |
|----------|-------------|
| `getInitials(name)` | Returns 2 uppercase letters from a group name |
| `formatDate(ts)` | Formats a timestamp → `"9 Mar 2023"` |
| `formatTime(ts)` | Formats a timestamp → `"10:10 AM"` |
| `GROUP_COLORS` | Array of 6 preset colours for group avatars |

---

## 💾 Data Storage

All data is stored in **`localStorage`** under two keys:

| Key | Type | Description |
|-----|------|-------------|
| `pn_groups` | `Group[]` | Array of group objects |
| `pn_notes` | `Record<groupId, Note[]>` | Map of group ID → array of notes |

### Group object
```json
{
  "id": "1710000000000",
  "name": "My Notes",
  "color": "#B38BFA",
  "createdAt": 1710000000000
}
```

### Note object
```json
{
  "id": "1710000012345",
  "text": "This is a note",
  "createdAt": 1710000012345,
  "updatedAt": 1710000012345
}
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Save and send the current note |
| `Shift + Enter` | Insert a new line in the note |
| `Escape` | Close the Create Group modal |

---

## 🎨 Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Primary purple | `#4B4ACF` | Notes panel header, focused inputs |
| Dark navy | `#2F2F7A` | FAB button, Create button |
| Background blue | `#DAE5F5` | Notes area, empty state |
| Active group | `#DDE8FF` | Selected group highlight in sidebar |

Group avatar colours (user-selectable):
`#B38BFA` · `#FF79F2` · `#43E6FC` · `#F19576` · `#0047FF` · `#6691FF`

---

## 📱 Responsive Behaviour

| Viewport | Layout |
|----------|--------|
| **Desktop (> 700 px)** | Sidebar (320 px fixed) + notes panel side by side |
| **Mobile (≤ 700 px)** | Sidebar fills screen; tapping a group slides it away and shows the notes panel; a `←` back button returns to the sidebar |

---

## 🛠️ Built With

- [React 18](https://react.dev/) — UI library
- [React Scripts 5](https://create-react-app.dev/) — zero-config build tooling
- CSS Modules — scoped component styles
- LocalStorage API — client-side persistence (no backend required)

---

## 📄 License

This project was created as part of the **Cuvette React Module Test**. Free to use for educational purposes.
