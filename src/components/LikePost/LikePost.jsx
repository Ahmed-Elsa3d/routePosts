import { Heart } from "lucide-react";
import React, { useContext, useState } from "react";

import { AuthContext } from "../../Context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import axios from "axios";

export default function LikePost({ postId, likes, liked }) {
  const { token } = useContext(AuthContext);
  const [didLiked, setDidLiked] = useState(liked);
  const [likeCounts, setLikeCounts] = useState(likes);

  function handlePostLike() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${postId}/like`,
      {},
      {
        headers: { token: token },
      },
    );
  }
  const { mutate } = useMutation({
    mutationFn: handlePostLike,
    onSuccess: (data) => {
      setDidLiked(data.data.data.liked);
      setLikeCounts(data.data.data.likesCount);
    },
    onError: (err) => {
      toast.error(err);
    },
  });
  return (
    <button
      type="button"
      onClick={() => mutate()}
      className={` cursor-pointer active:scale-95 ${didLiked ? "text-red-600!" : ""} `}
      aria-label={`Like post, ${likeCounts} likes`}
    >
      <Heart />

      {likeCounts}
    </button>
  );
}
