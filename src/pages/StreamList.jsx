import { useState } from 'react';
import TitleCard from '../components/TitleCard.jsx';
import StreamForm from '../components/StreamForm.jsx';
import PosterShow from '../components/PosterShow.jsx';
import Icon from '../components/Icon.jsx';

function StreamList() {
  const [lastEntry, setLastEntry] = useState('');

  const handleAdd = (entry) => {
    console.log('StreamList input:', entry);
    setLastEntry(entry);
  };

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
        <p className="status" role="status">
          {lastEntry && (
            <>
              <Icon name="check_circle" />
              <span>Logged “{lastEntry}” to the console.</span>
            </>
          )}
        </p>
      </TitleCard>
      <PosterShow />
    </>
  );
}

export default StreamList;
