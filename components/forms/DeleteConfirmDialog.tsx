'use client';

interface Props {
  open: boolean;
  prospectName: string;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export default function DeleteConfirmDialog({ open, prospectName, onClose, onConfirm }: Props) {
  if (!open) return null;

  const handleConfirm = async () => {
    await onConfirm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <div className="bg-[#0D1628] border border-[#1E2D4A] rounded-xl w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
        <div className="px-6 py-4 border-b border-[#1E2D4A]">
          <h2 className="text-base font-semibold text-[#F8F9FB]">Delete Prospect</h2>
        </div>
        <div className="px-6 py-4">
          <p className="text-sm text-[#8492AB]">
            Are you sure you want to delete <span className="text-[#F8F9FB] font-medium">{prospectName}</span>? This action cannot be undone.
          </p>
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#1E2D4A]">
          <button onClick={onClose} className="px-4 py-2 border border-[#1E2D4A] rounded-lg text-xs text-[#8492AB] hover:text-[#F8F9FB] transition-colors">Cancel</button>
          <button onClick={handleConfirm} className="px-4 py-2 bg-red-500/15 border border-red-500/30 rounded-lg text-xs font-medium text-red-400 hover:bg-red-500/20 transition-colors">Delete</button>
        </div>
      </div>
    </div>
  );
}
