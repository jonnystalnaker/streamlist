import TitleCard from '../components/TitleCard.jsx';
import Icon from '../components/Icon.jsx';

function Placeholder({ icon, title, message, children }) {
  return (
    <TitleCard title={title}>
      <p className="lede">
        <Icon name={icon} />
        {message}
      </p>
      {children}
    </TitleCard>
  );
}

export default Placeholder;
