import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <p className="font-mono text-accent text-sm mb-3">404</p>
      <h1 className="font-serif text-3xl text-ink mb-4">This route doesn&rsquo;t exist.</h1>
      <p className="text-muted mb-8">Unlike my code, at least this error message is on purpose.</p>
      <Link to="/" className="px-5 py-2.5 bg-ink text-paper text-sm font-medium">
        Back home
      </Link>
    </div>
  );
}
