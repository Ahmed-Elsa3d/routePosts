import { Camera, X, Check } from "lucide-react";
import useUploadProfilePhoto from "../hooks/useUploadProfilePhoto";

export default function ChangePhotoModal({ onClose, imgValue, imgRef }) {
  const { mutate } = useUploadProfilePhoto();
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Update profile photo"
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
              <Camera size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Update profile photo
              </h2>
              <p className="text-xs text-gray-500">
                Choose a new photo for your profile.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="cursor-pointer rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Image Preview */}
        <div className="space-y-5 p-5">
          <div className="flex items-center justify-center rounded-2xl bg-gray-50 py-7">
            <div className="size-60 overflow-hidden rounded-full bg-gray-200 shadow-md ring-4 ring-white">
              <img
                src={imgValue}
                alt="Profile preview"
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-100 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={() => mutate(imgRef, { onSuccess: () => onClose() })}
            type="button"
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-95"
          >
            <Check size={17} />
            Save photo
          </button>
        </div>
      </div>
    </div>
  );
}
