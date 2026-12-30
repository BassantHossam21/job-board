import Link from "next/link";

const linkStyle =
  "border-3 border-border px-5 py-2 font-heading text-sm font-bold hover:bg-foreground hover:text-background";

const NavbarHeader = () => {
  return (
    <nav className="sticky top-0 z-50 border-b-3 border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-heading text-2xl font-bold tracking-tight">
          WAZIFA<span className="text-accent">_</span>
        </Link>
        <div className="flex items-center">
          <Link href="/" className={linkStyle}>
            HOME
          </Link>
          <Link href="/jobs" className={`${linkStyle} border-l-0`}>
            BROWSE JOBS
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavbarHeader;
