import { useEffect, useState } from 'react';
import TitleCard from '../components/TitleCard.jsx';
import StreamForm from '../components/StreamForm.jsx';
import PosterShow from '../components/PosterShow.jsx';
import WatchItem from '../components/WatchItem.jsx';

const storageKey = 'streamlist.watchlist';

function isEntry(item) {
  return typeof item?.id === 'string' && typeof item.title === 'string'
    && typeof item.watched === 'boolean';
}

function StreamList() {
  const [items, setItems] = useState([]);
  const [confirmation, setConfirmation] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (Array.isArray(saved)) setItems(saved.filter(isEntry));
    } catch {
      setNotice('Could not open the saved list.');
    }
  }, []);

  function update(next) {
    setItems(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setNotice('');
    } catch {
      setNotice('Could not save changes on this device.');
    }
  }

  function handleAdd(title) {
    console.log('StreamList input:', title);
    const id = crypto.getRandomValues(new Uint32Array(4)).join('-');
    update([...items, { id, title, watched: false }]);
    setConfirmation(`Added “${title}” to the watchlist. ${items.length + 1} total.`);
  }

  return (
    <>
      <TitleCard title="Watchlist" intro>
        <p className="lede tagline">“The stuff that streams are made of.”</p>
        <StreamForm
          onSubmit={handleAdd}
          label="Movie or show title"
          placeholder="Movie or show title"
          buttonText="Add to list"
        />
        <span className="sr-only" role="status">{confirmation}</span>
        {notice && <p role="alert">{notice}</p>}
        {items.length > 0 && (
          <ul className="watch-items" aria-label="Watchlist">
            {items.map((item) => (
              <WatchItem
                key={item.id}
                item={item}
                onChange={(edited) => update(items.map((row) => row.id === item.id ? edited : row))}
                onDelete={() => {
                  if (window.confirm(`Delete “${item.title}”?`)) {
                    update(items.filter((row) => row.id !== item.id));
                  }
                }}
              />
            ))}
          </ul>
        )}
      </TitleCard>
      <PosterShow />
    </>
  );
}

export default StreamList;
