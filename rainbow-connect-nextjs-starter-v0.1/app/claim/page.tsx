import Nav from '@/components/Nav';

export default function Claim() {
  return (
    <>
      <Nav />
      <main className="section">
        <h2>Claim Your Business</h2>
        <p className="muted">This is the first owner onboarding flow. In the database version, this form will save to Supabase.</p>
        <form className="form">
          <input placeholder="Your name" />
          <input placeholder="Business email" />
          <input placeholder="Business website" />
          <input placeholder="Business name" />
          <button className="button">Submit Claim Request</button>
        </form>
      </main>
    </>
  );
}
