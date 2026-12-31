import type { ComponentProps } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = {
  title: string;
  subtitle: string;
  actionButtonLink: string;
  actionButtonVariant?: ComponentProps<typeof Button>["variant"];
  actionButtonText: string;
};

function AdminPageHeader({
  title,
  subtitle,
  actionButtonLink,
  actionButtonVariant = "default",
  actionButtonText,
}: Props) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="font-heading text-4xl font-bold">{title}</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground">
          {subtitle}
        </p>
      </div>
      <Button
        nativeButton={false}
        render={<Link href={actionButtonLink} />}
        variant={actionButtonVariant}
        className="h-11 px-6 text-xs shadow-brutal-lg"
      >
        {actionButtonText}
      </Button>
    </div>
  );
}

export default AdminPageHeader;
