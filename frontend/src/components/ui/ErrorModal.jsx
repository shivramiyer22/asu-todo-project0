'use client';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertCircle } from 'lucide-react';

export const ErrorModal = ({ isOpen, onClose, title, message, description }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <DialogTitle className="text-red-800">{title}</DialogTitle>
          </div>
        </DialogHeader>
        <div className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800 font-medium">{message}</p>
            {description && (
              <p className="text-sm text-red-700 mt-2">{description}</p>
            )}
          </div>
          <div className="flex justify-end">
            <Button 
              onClick={onClose}
              variant="outline"
              className="bg-red-50 border-red-200 text-red-800 hover:bg-red-100"
            >
              Dismiss
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
