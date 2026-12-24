import { ImagePlus, Pencil, X, Save } from "lucide-react";
import { useContext, useRef, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export default function EditPostModal({
  closeModal,
  body,
  bodyImg,
  author,
  authorPhoto,
  postId,
  commentId,
}) {
  const isComment = Boolean(commentId);
  const bodyEle = useRef(null);
  const imgEle = useRef(null);
  const { token } = useContext(AuthContext);
  const [imgValue, setImgValue] = useState(bodyImg);
  const queryClient = useQueryClient();

  function editPost({ body, image }) {
    const formData = new FormData();

    if (isComment) {
      formData.append("content", body);
    } else {
      formData.append("body", body);
      formData.append("image", image);
    }

    if (isComment) {
      return axios.put(
        `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
        formData,
        {
          headers: { token: token },
        },
      );
    } else {
      return axios.put(
        `https://route-posts.routemisr.com/posts/${postId}`,
        formData,
        {
          headers: { token: token },
        },
      );
    }
  }
  const { mutate } = useMutation({
    mutationFn: editPost,
    onSuccess: (data) => {
      closeModal();
      toast.success(data.data.message);

      if (isComment) {
        queryClient.invalidateQueries({
          queryKey: ["comments", postId],
        });
      }
      queryClient.invalidateQueries({
        queryKey: ["allPosts"],
      });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || err.message);
    },
  });

  function handleSubmit() {
    const body = bodyEle.current?.value.trim();
    const image = imgEle.current?.files[0];

    mutate({ body, image });
  }
  return (
    <div
      onClick={closeModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-title"
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <Pencil size={20} className="text-emerald-700" />
            <h2 className="text-lg font-bold text-gray-900">
              {isComment ? "Edit comment" : "Edit post"}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Close"
            className="cursor-pointer rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[60vh] overflow-y-auto p-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="avatar" aria-hidden="true">
              {authorPhoto ? (
                <img
                  className="w-full object-cover h-full rounded-full"
                  src={authorPhoto}
                />
              ) : (
                author.slice(0, 1)
              )}
            </span>

            <div>
              <h3 className="font-semibold text-gray-900">{author}</h3>
              <span className="text-xs text-gray-500">Public</span>
            </div>
          </div>

          <textarea
            ref={bodyEle}
            defaultValue={body}
            placeholder="What's on your mind?"
            aria-label="Post content"
            className="min-h-32 w-full resize-none text-base text-gray-800 outline-none placeholder:text-gray-400"
          />
          {!isComment && (
            <>
              {imgValue && (
                <div className="relative mt-3 overflow-hidden rounded-xl border border-gray-200">
                  <img
                    src={imgValue}
                    alt="Post preview"
                    className="max-h-64 w-full object-contain"
                  />

                  <button
                    onClick={() => {
                      setImgValue(null);
                      imgEle.current.value = null;
                    }}
                    type="button"
                    aria-label="Remove image"
                    className="absolute top-3 right-3 cursor-pointer rounded-full bg-white/90 p-2 text-gray-700 shadow-sm transition hover:bg-red-50 hover:text-red-600"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}

              <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-gray-300 px-4 py-3 transition hover:border-emerald-500 hover:bg-emerald-50">
                <span className="text-sm font-medium text-gray-600">
                  {imgValue ? "Change photo" : "Add photo"}
                </span>

                <ImagePlus size={22} className="text-emerald-700" />

                <input
                  ref={imgEle}
                  type="file"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setImgValue(file ? URL.createObjectURL(file) : null);
                  }}
                />
              </label>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-gray-100 px-5 py-4">
          <button
            type="button"
            onClick={closeModal}
            className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            type="button"
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            <Save size={17} />
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
