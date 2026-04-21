// filepath: src/components/layout/header/index.tsx
import Link from 'next/link';

export function Header() {
  return (
    <header className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold">
          MyApp
        </Link>
        <nav className="navbar-nav ms-auto flex-row gap-3">
          <Link href="/login" className="nav-link fw-medium">
            Login
          </Link>
          <Link href="/register" className="nav-link fw-medium">
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}