import Nav from '@/components/Nav';
import { businesses } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function BusinessProfile({ params }: { params: { slug: string } }) {
  const business = businesses.find((b) => b.slug === params.slug);
  if (!business) return notFound();

  return (
    <>
      <Nav />
      <main className="section">
        <a href="/directory" className="muted">← Back to directory</a>
        <div className="profile-hero" style={{marginTop: 20}}>
          <div>
            <span className="verified">{business.emoji} {business.badge}</span>
            <h2>{business.name}</h2>
            <p>{business.category} • {business.area} • Seattle</p>
          </div>
          <a className="button" href={`/claim?business=${business.slug}`}>Claim This Listing</a>
        </div>

        <div className="profile-grid">
          <div className="panel">
            <h3>About</h3>
            <p className="muted">{business.description}</p>
            <h3>Details</h3>
            <p>Website: {business.website}</p>
            <p>Phone: {business.phone}</p>
            <p>Address: {business.address}</p>
          </div>
          <div className="panel">
            <h3>Trust Signals</h3>
            <p>✅ Public business information</p>
            <p>✅ Community feedback planned</p>
            <p>✅ Report issue flow planned</p>
            <p>✅ Owner claim flow ready</p>
          </div>
        </div>
      </main>
    </>
  );
}
