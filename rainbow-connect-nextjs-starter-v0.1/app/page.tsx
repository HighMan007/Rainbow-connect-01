import Nav from '@/components/Nav';
import BusinessCard from '@/components/BusinessCard';
import { businesses } from '@/lib/data';

export default function Home() {
  const featured = businesses.slice(0, 8);

  return (
    <>
      <Nav />
      <main>
        <section className="hero">
          <div>
            <div className="badge">Seattle MVP • Real App Starter v0.1</div>
            <h1>Find Places Where You Belong.</h1>
            <p>Discover LGBTQ+-affirming businesses, healthcare, events, and community resources in Seattle.</p>

            <form className="search-card" action="/directory">
              <input name="q" placeholder="Search coffee, HIV testing, hotels, therapists..." />
              <button className="button">Search Seattle</button>
            </form>

            <div className="chips">
              <a href="/directory?q=coffee">☕ Coffee</a>
              <a href="/directory?q=healthcare">❤️ Healthcare</a>
              <a href="/directory?q=hotels">🏨 Hotels</a>
              <a href="/directory?q=nightlife">🍸 Nightlife</a>
              <a href="/directory?q=legal">⚖️ Legal</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <h2>Seattle Directory Preview</h2>
              <p className="muted">Early listings for the first Rainbow Connect city.</p>
            </div>
            <a className="button" href="/directory">View directory</a>
          </div>
          <div className="grid">
            {featured.map((business) => <BusinessCard key={business.id} business={business} />)}
          </div>
        </section>

        <section id="healthcare" className="section">
          <h2>Healthcare First</h2>
          <p className="muted">Healthcare is one of our highest-value launch categories: HIV testing, PrEP/PEP, mental health, dental care, primary care, and support organizations.</p>
        </section>
      </main>
      <footer><strong>Rainbow Connect</strong><span>Trust over traffic. Seattle first. World next.</span></footer>
    </>
  );
}
