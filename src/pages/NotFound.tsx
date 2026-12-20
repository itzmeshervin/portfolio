import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-5">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="text-center">
        <p className="font-mono text-sm text-brand">Error 404</p>
        <h1 className="mt-4 text-6xl font-semibold tracking-tighter sm:text-8xl">
          Page <span className="font-serif font-normal italic text-gradient">not found</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md break-all font-mono text-sm text-subtle">
          $ cd {pathname}<br />No such file or directory
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-fg transition-opacity hover:opacity-90"
        >
          <ArrowLeft size={16} /> Back home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
