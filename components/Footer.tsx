export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>
          © {new Date().getFullYear()} CampusHub — built with the Next.js App Router
        </p>
        <p className="muted">Advance Web Technologies · Assignment 3</p>
      </div>
    </footer>
  );
}
