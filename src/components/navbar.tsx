import Link from "next/link";
import { Button } from "@/components/ui/8bit/button";
import { ModeToggle } from "@/components/themeSwitch";

const navLinks = [
  { label: "賽程", href: "/schedule" },
  { label: "戰績", href: "/standings" },
  { label: "球隊", href: "/teams" },
  { label: "數據", href: "/stats" },
  { label: "新聞", href: "/news" },
];

export function Navbar() {
  return (
    <nav className="border-b-4 border-dashed border-foreground/30 dark:border-ring/30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="retro flex items-center gap-2 text-lg">
          <span className="text-2xl">&#9918;</span>
          <span className="hidden sm:inline">CPBL 中華職棒</span>
          <span className="sm:hidden">CPBL</span>
        </Link>

        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Button
              key={link.href}
              variant="ghost"
              size="sm"
              className="text-md"
              asChild
            >
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
}
