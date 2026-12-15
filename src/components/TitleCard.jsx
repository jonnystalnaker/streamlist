import './TitleCard.css';

function TitleCard({ title, intro, children }) {
  return (
    <section className="title-card">
      <picture>
        <source media="(max-width: 780px)" srcSet="/midnight-small.webp" />
        <img className="street" src="/midnight.webp" width="2098" height="749" alt="" />
      </picture>
      <div className="credit">
        <h1>
          {intro && <img className="script" width="226" height="115" src="/your.svg" alt="Your " />}
          <span className="title-type">{title}</span>
        </h1>
        {children}
      </div>
    </section>
  );
}

export default TitleCard;
