import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import './WatchItem.css';

function WatchItem({ item, onChange, onDelete }) {
  const [draft, setDraft] = useState(null);
  const editButton = useRef(null);
  const { title, watched } = item;

  function closeEditor() {
    setDraft(null);
    requestAnimationFrame(() => editButton.current?.focus());
  }

  function save(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    onChange({ ...item, title: draft.trim() });
    closeEditor();
  }

  return (
    <li className="watch-item">
      {draft === null ? (
        <>
          <button
            className="watch-toggle"
            aria-label={`Watched: ${title}`}
            aria-pressed={watched}
            onClick={() => onChange({ ...item, watched: !watched })}
          >
            <Icon name={watched ? 'check_circle' : 'radio_button_unchecked'} />
            <span>{title}</span>
          </button>
          <button ref={editButton} aria-label={`Edit ${title}`} onClick={() => setDraft(title)}>
            <Icon name="edit" />
          </button>
          <button aria-label={`Delete ${title}`} onClick={onDelete}>
            <Icon name="delete" />
          </button>
        </>
      ) : (
        <form onSubmit={save} onKeyDown={(event) => {
          if (event.key === 'Escape') closeEditor();
        }}>
          <div className="input-wrap">
            <input
              autoFocus
              aria-label={`Rename ${title}`}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </div>
          <button aria-label="Save title" disabled={!draft.trim()}>
            <Icon name="check" />
          </button>
          <button type="button" aria-label="Cancel edit" onClick={closeEditor}>
            <Icon name="close" />
          </button>
        </form>
      )}
    </li>
  );
}

export default WatchItem;
