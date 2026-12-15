import './StreamForm.css';
import { useState } from 'react';
import Icon from './Icon.jsx';

// Controlled form. The parent decides what happens with each entry through onSubmit.
function StreamForm({ onSubmit, label, placeholder, buttonText }) {
  const [value, setValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const entry = value.trim();
    if (!entry) return;
    onSubmit(entry);
    setValue('');
  };

  return (
    <form className="stream-form" onSubmit={handleSubmit}>
      <label htmlFor="stream-input" className="sr-only">
        {label}
      </label>
      <div className="input-wrap">
        <Icon name="movie" className="input-icon" />
        <input
          id="stream-input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />
      </div>
      <button type="submit" className="btn-primary" disabled={!value.trim()}>
        <Icon name="add" />
        {buttonText}
      </button>
    </form>
  );
}

export default StreamForm;
