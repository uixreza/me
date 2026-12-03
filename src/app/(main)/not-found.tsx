import { BackToHome } from "@/components/UI/Buttons";

export default function NotFound() {
  return (
    <main className="flex min-h-[80svh] items-center pt-28">
      <div className="container-shell">
        <p className="eyebrow">404 / Lost</p>
        <h1 className="section-title mt-6">Nothing here.</h1>
        <p className="text-muted mt-6 max-w-lg text-lg">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-10">
          <BackToHome />
        </div>
      </div>
    </main>
  );
}
