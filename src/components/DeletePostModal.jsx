import { Trash2, X } from "lucide-react";
import useDeletePost from "../hooks/useDeletePost";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function DeletePostModal({ closeModal, postId, commentId }) {
  const isComment = Boolean(commentId);
  console.log(isComment);
  const { mutate, isPending } = useDeletePost();
  const queryClient = useQueryClient();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-red-50 text-red-600">
          <Trash2 size={26} />
        </div>

        <h2 id="delete-title" className="text-xl font-bold text-gray-900">
          {isComment ? " Delete comment?" : " Delete post?"}
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          {isComment
            ? "           Are you sure you want to delete this comment? This action cannot be undone."
            : "           Are you sure you want to delete this post? This action cannot be undone."}
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={closeModal}
            className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              mutate(
                { postId, commentId },
                {
                  onSuccess: () => {
                    closeModal();
                    toast.success(
                      isComment
                        ? "Comment deleted successfully"
                        : "Post deleted successfully",
                    );

                    if (isComment) {
                      queryClient.invalidateQueries({
                        queryKey: ["comments", postId],
                      });
                    }
                    queryClient.invalidateQueries({ queryKey: ["allPosts"] });
                  },
                  onerror: (err) => {
                    err;
                  },
                },
              );
            }}
            disabled={isPending}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={16} />
            {isComment
              ? isPending
                ? "Deleting..."
                : "Delete comment"
              : isPending
                ? "Deleting..."
                : "Delete post"}
          </button>
        </div>
      </div>
    </div>
  );
}
