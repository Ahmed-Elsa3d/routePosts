import { ImagePlus, UserPlus } from "lucide-react";
import PostCard from "../../components/PostCard";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import PostCardSkeleton from "../../components/PostCardSkeleton";
import CreatePost from "../../components/CreatePost/CreatePost";

export default function Posts() {
  const { token, userId } = useContext(AuthContext);
  function getAllPosts() {
    return axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        token: token,
      },
    });
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["allPosts"],
    queryFn: getAllPosts,
    gcTime: 2000,
  });

  const postsList = data?.data.data.posts;

  return (
    <main id="main-content" className="page-wrap feed-layout">
      <div className="feed-column">
        <header className="feed-heading">
          <h1>Your feed</h1>
          <p>
            See what the community is building and share what’s on your mind.
          </p>
        </header>

        <CreatePost />

        <div className="feed-filters" role="group" aria-label="Feed filters">
          <button type="button" aria-pressed="true" disabled>
            All posts
          </button>
          <button type="button" disabled>
            Following
          </button>
          <button type="button" disabled>
            My posts
          </button>
        </div>
        {isError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800"
          >
            <p className="font-semibold">{error?.response?.data.message}</p>
            <p className="mt-1 text-sm">Please try again in a moment.</p>
          </div>
        )}
        {isLoading ? (
          <PostCardSkeleton />
        ) : (
          postsList?.map((e) => {
            return (
              <PostCard
                author={e.user.name}
                yourPost={e.user._id === userId}
                autherPhoto={e.user.photo}
                handle={e.user.username}
                time={e.createdAt}
                body={e.body}
                bodyImg={e.image}
                likes={e.likesCount}
                comments={e.commentsCount}
                shares={e.sharesCount}
                postId={e._id}
                topCommentContent={e.topComment?.content}
                topCommentName={e.topComment?.commentCreator.name}
                topCommentPhoto={e.topComment?.commentCreator.photo}
                topComment={e.topComment}
                liked={e.likes.includes(userId)}
              />
            );
          })
        )}
      </div>

      <aside className="panel suggestions" aria-labelledby="suggestions-title">
        <h2 id="suggestions-title">People to follow</h2>
        <p>Find more voices for your feed.</p>
        <ul>
          <li>
            <span className="avatar avatar-warm" aria-hidden="true">
              O
            </span>
            <div className="member-name">
              <strong>Omar Sami</strong>
              <span>@omarsami</span>
            </div>
            <button
              className="icon-button"
              type="button"
              disabled
              aria-label="Follow Omar Sami"
            >
              <UserPlus size={18} />
            </button>
          </li>
          <li>
            <span className="avatar" aria-hidden="true">
              L
            </span>
            <div className="member-name">
              <strong>Leila Hassan</strong>
              <span>@leilahassan</span>
            </div>
            <button
              className="icon-button"
              type="button"
              disabled
              aria-label="Follow Leila Hassan"
            >
              <UserPlus size={18} />
            </button>
          </li>
        </ul>
      </aside>
    </main>
  );
}
