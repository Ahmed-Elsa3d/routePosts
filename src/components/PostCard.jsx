import {
  Bookmark,
  ChevronDown,
  Ellipsis,
  Globe2,
  MessageCircle,
  Pencil,
  Repeat2,
  Send,
  Trash2,
} from "lucide-react";
import { useContext, useRef, useState } from "react";
import Comments from "./Comments/Comments";
import { AuthContext } from "../Context/AuthContext";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import LikePost from "./LIkePost/LikePost";
import { useNavigate } from "react-router";
import DeletePostModal from "./DeletePostModal";
import EditPostModal from "./EditPostModal";

export default function PostCard({
  author,
  authorPhoto,
  handle,
  time,
  body,
  likes,
  comments,
  shares,
  bodyImg,
  topCommentContent,
  topCommentName,
  topCommentPhoto,
  postId,
  topComment,
  liked,
  postDetails = false,
  yourPost,
}) {
  const [showAllComments, setShowAllComments] = useState(postDetails);
  const nav = useNavigate();
  const commentElement = useRef(null);
  const [commentCount, setCommentCount] = useState(comments);
  const [showDeleteModal, setDeleteModal] = useState(false);
  const [showEditModal, setEditModal] = useState(false);
  const { token } = useContext(AuthContext);
  function handleAddComment() {
    const formData = new FormData();
    formData.append("content", commentElement.current.value);
    return axios.post(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      formData,
      {
        headers: { token: token },
      },
    );
  }
  const queryclient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: handleAddComment,
    onSuccess: (data) => {
      toast.success(data.data.message);
      queryclient.invalidateQueries({ queryKey: ["comments", postId] });
      setShowAllComments(true);
      setCommentCount((res) => res + 1);
      commentElement.current.value = "";
    },
    onError: (err) => {
      toast.error(err.response.data.message);
    },
  });

  return (
    <>
      <article className="panel post-card" key={postId}>
        <header className="post-header">
          <span className="avatar" aria-hidden="true">
            {authorPhoto ? (
              <img className="w-full object-fill" src={authorPhoto} />
            ) : (
              author.slice(0, 1)
            )}
          </span>

          <div className="member-name">
            <strong>{author}</strong>
            <span>
              {handle} ·{" "}
              {new Date(time).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                hour12: true,
              })}
              <Globe2 size={13} aria-label="Public" />
            </span>
          </div>
          {yourPost && (
            <details className="group relative shrink-0 self-start">
              <summary
                aria-label="Post options"
                className="grid size-9 cursor-pointer list-none place-items-center rounded-lg text-emerald-900 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 group-open:bg-emerald-50 [&::-webkit-details-marker]:hidden"
              >
                <Ellipsis size={20} aria-hidden="true" />
              </summary>
              <div className="absolute inset-e-0 top-full z-10 mt-1 w-36 rounded-xl border border-gray-200 bg-white p-1 shadow-lg">
                <button
                  onClick={() => setEditModal(true)}
                  type="button"
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <Pencil size={15} aria-hidden="true" />
                  Edit
                </button>
                <button
                  onClick={() => setDeleteModal(true)}
                  type="button"
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-medium text-red-700 hover:bg-red-50"
                >
                  <Trash2 size={15} aria-hidden="true" />
                  Delete
                </button>
              </div>
            </details>
          )}
        </header>

        <p className="post-body">{body}</p>

        {bodyImg && <img className="post-image" src={bodyImg} />}

        <div className="post-actions flex-wrap">
          <LikePost likes={likes} postId={postId} liked={liked} />

          <button
            onClick={() => setShowAllComments((rev) => !rev)}
            type="button"
            aria-label={`${commentCount} comments`}
          >
            <MessageCircle className="hover:text-green-900 cursor-pointer" />
            {commentCount}
          </button>

          <button
            type="button"
            disabled
            aria-label={`Share post, ${shares} shares`}
          >
            <Repeat2 />
            {shares}
          </button>

          <div className="ms-auto flex shrink-0 items-center">
            <button type="button" disabled aria-label="Save post">
              <Bookmark />
            </button>
            {postDetails || (
              <button
                type="button"
                onClick={() => {
                  nav(postId);
                }}
                className="cursor-pointer "
              >
                <span className="rounded-md bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-emerald-900 hover:text-emerald-950 transition-all duration-150">
                  View details
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-gray-200 px-4 py-4">
          <form className="flex flex-1 items-center gap-2 rounded-full border border-gray-200 bg-gray-100 px-4 py-2 focus-within:border-green-600">
            <input
              type="text"
              placeholder="Write a comment..."
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              ref={commentElement}
            />

            <button
              type="button"
              className="cursor-pointer rounded-full bg-green-700 p-2 text-white transition hover:bg-green-800"
              aria-label="Send comment"
              onClick={() => mutate()}
            >
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* Top Comment */}

        {showAllComments ? (
          <Comments postId={postId} />
        ) : topComment != null ? (
          <section className="space-y-4 border-t border-emerald-100 bg-emerald-50/30 px-4 py-5 sm:px-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-950">
              <MessageCircle
                size={17}
                className="text-emerald-700"
                aria-hidden="true"
              />
              Top Comment
            </h3>

            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-emerald-100 text-sm font-semibold text-emerald-900"
              >
                {topCommentPhoto ? (
                  <img
                    src={topCommentPhoto}
                    alt=""
                    className="size-full object-cover"
                  />
                ) : (
                  topCommentName?.charAt(0).toUpperCase()
                )}
              </span>

              <div className="min-w-0 flex-1 rounded-2xl rounded-ss-sm border border-emerald-100 bg-white px-3.5 py-3">
                <h4 className="text-sm font-semibold wrap-break-word text-emerald-950">
                  {topCommentName}
                </h4>

                <p className="mt-1 text-sm leading-relaxed wrap-break-word whitespace-pre-wrap text-gray-700">
                  {topCommentContent}
                </p>
              </div>
            </div>
            {comments > 1 && (
              <button
                type="button"
                onClick={() => setShowAllComments(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:border-emerald-300 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <MessageCircle size={16} aria-hidden="true" />
                View all comments
                <ChevronDown size={14} aria-hidden="true" />
              </button>
            )}
          </section>
        ) : null}
      </article>
      {showDeleteModal && (
        <DeletePostModal
          closeModal={() => setDeleteModal(false)}
          postId={postId}
        />
      )}
      {showEditModal && (
        <EditPostModal
          closeModal={() => setEditModal(false)}
          postId={postId}
          author={author}
          authorPhoto={authorPhoto}
          body={body}
          bodyImg={bodyImg}
        />
      )}
    </>
  );
}
