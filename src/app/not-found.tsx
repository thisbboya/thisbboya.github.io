import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center border-t-8 border-orange px-6">
      <div className="max-w-[560px] border-2 border-ink bg-surface p-10 text-center shadow-hard-blue">
        <p className="font-display text-[96px] font-black leading-none text-orange">404</p>
        <h1 className="mt-4 font-display text-3xl font-black">THIS PAGE WANDERED OFF</h1>
        <p className="mt-3 text-soft">The link might be old, or I moved things around while building in public.</p>
        <Link href="/" className="mt-6 inline-block border-2 border-ink bg-ink px-6 py-3 font-bold text-bg no-underline">
          BACK HOME
        </Link>
      </div>
    </main>
  );
}
