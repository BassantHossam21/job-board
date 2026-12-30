async function NavbarFooter() {
  "use cache";

  return (
    <footer className="border-t-3 border-border bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8">
        <p className="font-heading text-sm font-bold">
          WAZIFA_ © {new Date().getFullYear()}
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          BUILT WITH BRUTAL HONESTY
        </p>
      </div>
    </footer>
  );
}

export default NavbarFooter;
