import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center">
      <div className="container-content text-center">
        <p className="font-display text-6xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Back home
        </Link>
      </div>
    </section>
  );
}
