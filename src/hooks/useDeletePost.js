import React, { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export default function useDeletePost() {
  const { token } = useContext(AuthContext);
  function deletePost({ postId, commentId }) {
    if (commentId) {
      return axios.delete(
        `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
        {
          headers: {
            token: token,
          },
        },
      );
    } else {
      return axios.delete(`https://route-posts.routemisr.com/posts/${postId}`, {
        headers: {
          token: token,
        },
      });
    }
  }

  return useMutation({
    mutationFn: deletePost,
  });
}
