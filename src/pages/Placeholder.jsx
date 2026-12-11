import Icon from '../components/Icon.jsx';

// Shared empty state for pages that get built in later weeks.
function Placeholder({ icon, title, message }) {
  return (
    <section className="page placeholder">
      <Icon name={icon} className="placeholder-icon" />
      <h1>{title}</h1>
      <p className="lede">{message}</p>
    </section>
  );
}

export default Placeholder;
