import { Camera } from "lucide-react";
import ChangePhotoModal from "./changePhotoModal";
import { useRef, useState } from "react";
export default function UploadProfilePhoto() {
  const imgEle = useRef(null);
  const [showModal, SetShowModal] = useState(false);
  const [imgValue, setImgValue] = useState(null);

  function closeModal() {
    SetShowModal(false);
    imgEle.current.value = "";
    setImgValue(null);
  }
  return (
    <>
      <label
        htmlFor="uploadPhotoInput"
        className="button button-outline active:scale-95 cursor-pointer"
      >
        <Camera size={17} /> Update photo
      </label>
      <input
        type="file"
        hidden
        ref={imgEle}
        id="uploadPhotoInput"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) setImgValue(URL.createObjectURL(file));
          SetShowModal(true);
        }}
      />
      {showModal ? (
        <ChangePhotoModal
          imgValue={imgValue}
          imgRef={imgEle?.current.files[0]}
          onClose={closeModal}
        />
      ) : (
        ""
      )}
    </>
  );
}
