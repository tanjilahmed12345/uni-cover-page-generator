import React from 'react';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface ResetAllButtonProps {
  onConfirm: () => void;
}

/** "Reset all" with a confirmation dialog (it also clears the autosaved copy). */
const ResetAllButton: React.FC<ResetAllButtonProps> = ({ onConfirm }) => (
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button type="button" variant="outline" size="sm">
        <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
        Reset all
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Reset everything?</AlertDialogTitle>
        <AlertDialogDescription>
          This restores the sample content, layout, colours, fonts and visibility settings, and removes your saved
          draft from this browser. This cannot be undone.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={onConfirm}>Reset all</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

export default ResetAllButton;
