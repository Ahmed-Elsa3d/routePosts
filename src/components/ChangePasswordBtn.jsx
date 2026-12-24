import { LockKeyhole } from "lucide-react";
import { useState } from "react";
import ChangePasswordModal from "./ChangePasswordModal";

export default function ChangePasswordBtn() {
  const [showModal, SetShowModal] = useState(false);
  function closeModal() {
    SetShowModal(false);
  }
  return (
    <>
      <button
        onClick={() => {
          SetShowModal(true);
        }}
        type="button"
        className="button button-outline flex cursor-pointer items-center gap-2 transition-all duration-200 hover:bg-emerald-50! active:scale-95"
      >
        <LockKeyhole size={17} />
        Change password
      </button>
      {showModal ? <ChangePasswordModal onClose={closeModal} /> : ""}
    </>
  );
}
