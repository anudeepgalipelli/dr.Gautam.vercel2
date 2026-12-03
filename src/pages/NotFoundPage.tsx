import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';

export function NotFoundPage() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-xl px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pine-700">404</p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-navy md:text-5xl">Page not found</h1>
        <p className="mt-4 text-base text-muted">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-pine-700 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-pine-900"
          >
            <span>Back to Home</span>
            <ArrowRightIcon className="size-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white px-6 py-3 text-sm font-bold text-navy transition-colors hover:border-pine-700"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
