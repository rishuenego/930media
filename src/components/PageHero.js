export default function PageHero({ kicker, title, lede }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <p className="kicker">{kicker}</p>
        <h1>
          {title.map((line, index) => (
            <span key={line}>
              {line}
              {index < title.length - 1 ? <br /> : null}
            </span>
          ))}
        </h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
    </header>
  );
}
