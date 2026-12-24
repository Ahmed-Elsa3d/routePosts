import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ImagePlus } from "lucide-react";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";

export default function CreatePost() {
  const queryclient = useQueryClient();
  const imgElement = useRef(null);
  const [imgValue, setImgValue] = useState(null);
  const { token } = useContext(AuthContext);
  const textareaElement = useRef(null);

  function createPostFn({ body, image }) {
    const formData = new FormData();
    formData.append("body", body);
    formData.append("image", image);

    return axios.post(`https://route-posts.routemisr.com/posts`, formData, {
      headers: { token: token },
    });
  }

  const { mutate } = useMutation({
    mutationFn: createPostFn,
    onSuccess: (data) => {
      toast.success(data.data.message);
      queryclient.invalidateQueries({ queryKey: ["allPosts"] });
      textareaElement.current.value = "";
      imgElement.current.value = "";
      setImgValue(null);
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || err.message || "Something goes wrong",
      );
    },
  });

  function handleSubmit() {
    const body = textareaElement.current?.value.trim();
    const image = imgElement.current?.files[0];
    if (!body || !image) {
      return toast.error("You must upload a photo and write a message");
    }

    mutate({ body, image });
  }

  return (
    <section className="panel composer" aria-labelledby="composer-title">
      <h2 id="composer-title">Create a post</h2>
      {imgValue != null && <img src={imgValue} />}
      <textarea
        aria-label="Post text"
        placeholder="What’s on your mind?"
        rows="3"
        ref={textareaElement}
      />
      <div className="composer-actions">
        <label htmlFor="ImgPost" className="button button-quiet">
          <ImagePlus size={19} /> Photo
        </label>
        <input
          ref={imgElement}
          onChange={(e) => {
            const file = e.target.files[0];
            setImgValue(file ? URL.createObjectURL(file) : null);
          }}
          type="file"
          hidden
          name=""
          id="ImgPost"
        />

        <button
          className="button button-primary"
          onClick={handleSubmit}
          type="button"
        >
          Publish post
        </button>
      </div>
    </section>
  );
}
