import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useUploadProfilePhoto() {
  const { token } = useContext(AuthContext);
  const queryClient = useQueryClient();
  function handlePostPhoto(imgRef) {
    const formData = new FormData();
    formData.append("photo", imgRef);
    return axios.put(
      "https://route-posts.routemisr.com/users/upload-photo",
      formData,
      { headers: { token: token } },
    );
  }
  return useMutation({
    mutationFn: handlePostPhoto,
    onSuccess: () => {
      toast.success("Your Profile Photo has Changed Successfully");
      queryClient.invalidateQueries({ queryKey: ["ownProfile"] });
    },
    onError: (err) => {
      console.log(err);
      toast.error(err.response?.data?.message || err.message);
    },
  });
}
