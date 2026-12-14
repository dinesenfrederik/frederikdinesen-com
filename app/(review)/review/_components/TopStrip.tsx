import Link from 'next/link';
import { logout } from '../actions';

/** Thin rack strip on top of every hub page. */
export default function TopStrip({ authed = true }: { authed?: boolean }) {
  return (
    <header className="rv-top">
      <div className="wrap">
        <span className="rv-screw" aria-hidden />
        <Link href="/review" className="rv-brand">
          FD Sound Labs <small>Redaktionen</small>
        </Link>
        {authed && (
          <nav>
            <a href="https://frederikdinesen.com/blog" target="_blank" rel="noreferrer">Bloggen ↗</a>
            <form action={logout}>
              <button>Log ud</button>
            </form>
            <span className="rv-screw" aria-hidden />
          </nav>
        )}
      </div>
    </header>
  );
}
