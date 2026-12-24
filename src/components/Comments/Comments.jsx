import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  Ellipsis,
  LoaderCircle,
  MessageCircle,
  MessageSquarePlus,
  Pencil,
  Trash2,
} from "lucide-react";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import DeletePostModal from "../DeletePostModal";
import EditPostModal from "../EditPostModal";

export default function Comments({ postId }) {
  const { token, userId } = useContext(AuthContext);
  const [selectedCommentId, setSelectedCommentId] = useState(null);
  const [selectedComment, setSelectedComment] = useState(null);
  function getAllComments() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,
      {
        headers: {
          token: token,
        },
      },
    );
  }
  const { data, isLoading, isError } = useQuery({
    queryKey: ["comments", postId],
    queryFn: getAllComments,
    gcTime: 3000,
  });
  const comments = data?.data?.data?.comments;

  return (
    <>
      <section className="space-y-4 border-t border-emerald-100 bg-emerald-50/30 px-4 py-5 sm:px-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-950">
          <MessageCircle
            size={17}
            className="text-emerald-700"
            aria-hidden="true"
          />
          All comments
        </h3>

        {isLoading ? (
          <p
            role="status"
            className="flex items-center justify-center gap-2 py-5 text-sm text-gray-600"
          >
            <LoaderCircle
              size={17}
              className="text-emerald-700 motion-safe:animate-spin"
              aria-hidden="true"
            />
            Loading comments…
          </p>
        ) : isError ? (
          <p
            role="status"
            className="rounded-xl border border-gray-200 bg-white px-4 py-4 text-sm text-gray-700"
          >
            Comments couldn’t be loaded.
          </p>
        ) : comments.length === 0 ? (
          <div className="grid justify-items-center gap-2 rounded-2xl border border-dashed border-emerald-200 bg-white px-4 py-8 text-center">
            <span className="mb-1 grid size-11 place-items-center rounded-xl bg-emerald-100 text-emerald-800">
              <MessageSquarePlus size={21} aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-emerald-950">
              Be the first to comment
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {comments.map((comment) => {
              const creator = comment.commentCreator;
              const myComment = creator?._id === userId;
              return (
                <li key={comment._id} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-emerald-100 text-sm font-semibold text-emerald-900"
                  >
                    {creator?.photo ? (
                      <img
                        src={creator.photo}
                        alt=""
                        className="size-full object-cover"
                      />
                    ) : (
                      creator?.name?.charAt(0).toUpperCase() || "?"
                    )}
                  </span>
                  <div className="min-w-0 flex-1 rounded-2xl rounded-ss-sm border border-emerald-100 bg-white px-3.5 py-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-semibold wrap-break-word text-emerald-950">
                        {creator?.name || "Unknown user"}
                      </h4>
                      {myComment ? (
                        <details className="group relative shrink-0 self-start">
                          <summary
                            aria-label="Post options"
                            className="grid size-9 cursor-pointer list-none place-items-center rounded-lg text-emerald-900 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 group-open:bg-emerald-50 [&::-webkit-details-marker]:hidden"
                          >
                            <Ellipsis size={20} aria-hidden="true" />
                          </summary>
                          <div className="absolute inset-e-0 top-full z-10 mt-1 w-36 rounded-xl border border-gray-200 bg-white p-1 shadow-lg">
                            <button
                              onClick={() => setSelectedComment(comment)}
                              type="button"
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-medium text-gray-700 hover:bg-gray-100"
                            >
                              <Pencil size={15} aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              onClick={() => setSelectedCommentId(comment._id)}
                              type="button"
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-medium text-red-700 hover:bg-red-50"
                            >
                              <Trash2 size={15} aria-hidden="true" />
                              Delete
                            </button>
                          </div>
                        </details>
                      ) : (
                        ""
                      )}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed wrap-break-word whitespace-pre-wrap text-gray-700">
                      {comment.content}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        {selectedCommentId && (
          <DeletePostModal
            closeModal={() => setSelectedCommentId(false)}
            postId={postId}
            commentId={selectedCommentId}
          />
        )}
        {selectedComment && (
          <EditPostModal
            closeModal={() => setSelectedComment(null)}
            postId={postId}
            commentId={selectedComment._id}
            body={selectedComment.content}
            author={selectedComment.commentCreator?.name}
            authorPhoto={selectedComment.commentCreator?.photo}
          />
        )}
      </section>
    </>
  );
}
