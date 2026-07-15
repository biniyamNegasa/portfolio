import { Button } from "@/components/ui/button";
import { socialLinks } from "@/lib/data";

export function SocialSidebar() {
  return (
    <aside className="fixed left-4 top-1/2 -translate-y-1/2 z-40 h-auto py-8 w-14 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm rounded-r-2xl hidden md:block">
      <div className="flex h-full w-full flex-col items-center justify-center gap-6">
        {socialLinks.map((link) => (
          <Button
            key={link.label}
            variant="ghost"
            size="icon"
            asChild
            className="h-10 w-10 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              title={link.label}
            >
              <link.icon className="h-5 w-5" />
            </a>
          </Button>
        ))}
      </div>
    </aside>
  );
}
