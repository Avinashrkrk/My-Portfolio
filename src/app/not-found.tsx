import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8 pt-20 pb-16">
      <div className="max-w-[680px]">
        <p className="font-mono text-sm text-muted">404</p>
        <h1 className="font-ui text-[36px] sm:text-[48px] font-bold tracking-[-0.025em] leading-[1.08] text-text mt-2">
          Page not found
        </h1>
        <p className="mt-4 text-text max-w-[65ch]">
          The page you asked for does not exist or may have moved during the
          redesign.
        </p>
        <p className="mt-6 font-ui text-sm">
          <Link href="/">Return home</Link>
        </p>
      </div>
    </div>
  );
}
