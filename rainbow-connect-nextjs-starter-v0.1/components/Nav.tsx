export default function Nav() {
  return (
    <header className="nav">
      <a className="logo" href="/">🌈 Rainbow Connect</a>
      <nav>
        <a href="/directory">Directory</a>
        <a href="/#healthcare">Healthcare</a>
        <a href="/claim">Claim Listing</a>
        <a className="nav-cta" href="/join">Join Beta</a>
      </nav>
    </header>
  );
}
