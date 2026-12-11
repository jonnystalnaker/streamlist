import { useState } from 'react';
import StreamForm from '../components/StreamForm.jsx';
import Icon from '../components/Icon.jsx';

function StreamList() {
  const [lastEntry, setLastEntry] = useState('');

  // Week 1 requirement: capture the user's input and log it to the console.
  const handleAdd = (entry) => {
    console.log('StreamList input:', entry);
    setLastEntry(entry);
  };

  return (
    <section className="page hero">
      <p className="eyebrow">Your watch list</p>
      <h1>What do you want to stream next?</h1>
      <p className="lede">
        Add a movie or show to your StreamList. Open the browser console to see each entry.
      </p>
      <StreamForm
        onSubmit={handleAdd}
        label="Movie or show title"
        placeholder="Search for a movie or show"
        buttonText="Add to list"
      />
      {lastEntry && (
        <p className="status" role="status">
          <Icon name="check_circle" filled />
          Logged "{lastEntry}" to the console.
        </p>
      )}
    </section>
  );
}

export default StreamList;
