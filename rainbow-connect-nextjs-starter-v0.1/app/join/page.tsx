import Nav from '@/components/Nav';

export default function Join() {
  return (
    <>
      <Nav />
      <main className="section">
        <h2>Join the Seattle Beta</h2>
        <p className="muted">Users, businesses, healthcare providers, and partners can request early access.</p>
        <form className="form">
          <input placeholder="Name" />
          <input placeholder="Email" />
          <select>
            <option>User</option>
            <option>Business owner</option>
            <option>Healthcare provider</option>
            <option>Community partner</option>
          </select>
          <button className="button">Join Beta</button>
        </form>
      </main>
    </>
  );
}
