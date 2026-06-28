type Business = {
  id: string; name: string; slug: string; category: string; area: string;
  badge: string; emoji: string; description: string;
};

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <a className="card" href={`/business/${business.slug}`}>
      <div className="card-img">{business.emoji}</div>
      <div className="card-body">
        <span className="verified">{business.badge}</span>
        <h3>{business.name}</h3>
        <p className="muted">{business.category} • {business.area}</p>
        <small className="muted">{business.description}</small>
      </div>
    </a>
  );
}
