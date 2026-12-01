import { LockIcon } from "lucide-react";
import { SchoolPanel } from "@/components/auth/school-panel";
import { site } from "@/lib/site";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <SchoolPanel />

      {/* On the navy panel the primary colour goes a deep navy, so buttons stay dark but stand apart from it; dialogs portal out of it */}
      <section
        className="flex flex-col bg-navy px-6 py-10 text-white [--primary-foreground:#ffffff] [--primary:#0f2438] [--ring:#ffffff] sm:px-10 lg:px-20 lg:py-16 xl:px-24"
      >
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col">
          <p className="border-b border-maroon pb-5 text-sm font-semibold tracking-[0.25em] uppercase">
            Admissions portal
          </p>

          <div className="flex flex-1 flex-col py-10">{children}</div>

          <footer className="flex flex-col gap-2 border-t border-maroon pt-5 text-sm text-white/80 sm:flex-row sm:justify-between">
            <span className="flex items-center gap-2">
              <LockIcon className="size-4" />
              256-bit encrypted official admissions process
            </span>
            <a href={`tel:${site.helpLine}`} className="hover:underline">
              Help line: {site.helpLine}
            </a>
          </footer>
        </div>
      </section>
    </main>
  );
}
