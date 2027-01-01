import { Button } from "@/components/ui/button";

type Props = {
  isOpen: boolean;
  onDelete: () => void;
  onCancel: () => void;
};

function DeletePopup({ isOpen, onDelete, onCancel }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-foreground/80" onClick={onCancel} />
      <div className="relative mx-4 w-full max-w-md border-3 border-border bg-background p-8 shadow-brutal">
        <h2 className="font-heading text-2xl font-bold">DELETE ITEM?</h2>
        <p className="mt-3 font-mono text-sm text-muted-foreground">
          ARE YOU SURE YOU WANT TO DELETE ?
        </p>
        <p className="mt-4 font-mono text-xs text-destructive">
          THIS ACTION CANNOT BE UNDONE.
        </p>
        <div className="mt-6 flex">
          <Button
            type="button"
            variant="destructive"
            className="h-12 px-6 shadow-brutal-lg"
            onClick={onDelete}
          >
            CONFIRM DELETE
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-12 border-l-0 px-6 shadow-brutal-lg"
            onClick={onCancel}
          >
            CANCEL
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DeletePopup;
