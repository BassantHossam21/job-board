type Props = {
  title: string;
  subtitle: string;
};

function ClientPageHeader({ title, subtitle }: Props) {
  return (
    <div>
      <h1 className="mb-2 font-heading text-5xl font-bold">{title}</h1>
      <p className="mb-8 font-mono text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
}

export default ClientPageHeader;
