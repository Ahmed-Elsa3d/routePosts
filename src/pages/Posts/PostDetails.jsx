import { useParams } from "react-router";
import PostCard from "../../components/PostCard";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";

export default function PostDetails() {
  const { id } = useParams();
  const { token, userId } = useContext(AuthContext);
  function getPost() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        token: token,
      },
    });
  }
  const { data, isError, isLoading } = useQuery({
    queryKey: ["post", id],
    queryFn: getPost,
    gcTime: 3000,
  });
  const post = data?.data.data.post;

  return (
    <>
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
          Loading the post...
        </p>
      ) : isError ? (
        <p
          role="status"
          className="rounded-xl border border-gray-200 bg-white px-4 py-4 text-sm text-gray-700"
        >
          the post couldn’t be loaded.
        </p>
      ) : (
        <PostCard
          author={post.user.name}
          yourPost={post.user._id === userId}
          autherPhoto={post.user.photo}
          handle={post.user.username}
          time={post.createdAt}
          body={post.body}
          bodyImg={post.image}
          likes={post.likesCount}
          comments={post.commentsCount}
          shares={post.sharesCount}
          postId={post._id}
          topCommentContent={post.topComment?.content}
          topCommentName={post.topComment?.commentCreator.name}
          topCommentPhoto={post.topComment?.commentCreator.photo}
          topComment={post.topComment}
          liked={post.likes.includes(userId)}
          postDetails={true}
        />
      )}
    </>
  );
}
