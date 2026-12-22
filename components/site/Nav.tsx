export default function Nav() {
  return (
    <header className="nav">
      <a className="nav-tag nav-name" href="#top">
        Timishot
      </a>
      <nav className="nav-tag" aria-label="Main">
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
