import Nav from '@/components/Nav';
import { businesses } from '@/lib/data';
import BusinessCard from '@/components/BusinessCard';

export default function Directory({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || '').toLowerCase();
  const filtered = q
    ? businesses.filter((b) =>
        [b.name, b.category, b.area, b.description, b.badge].join(' ').toLowerCase().includes(q)
      )
    : businesses;

  return (
    <>
      <Nav />
      <main className="section">
        <div className="section-head">
          <div>
            <h2>Seattle Directory</h2>
            <p className="muted">{q ? `Showing ${filtered.length} result(s) for "${q}".` : 'Browse trusted Seattle listings.'}</p>
          </div>
          <form className="search-card" action="/directory" style={{maxWidth: 520, margin: 0}}>
            <input name="q" placeholder="Search listings..." defaultValue={q} />
            <button className="button">Search</button>
          </form>
        </div>

        <div className="results-layout">
          <div className="map-box">Seattle Map Placeholder</div>
          <div className="grid" style={{gridTemplateColumns: '1fr 1fr'}}>
            {filtered.map((business) => <BusinessCard key={business.id} business={business} />)}
          </div>
        </div>
      </main>
    </>
  );
}
