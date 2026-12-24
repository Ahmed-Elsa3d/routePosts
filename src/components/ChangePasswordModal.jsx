import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LockKeyhole, X, KeyRound, ShieldCheck } from "lucide-react";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as z from "zod";
import { AuthContext } from "../Context/AuthContext";
import axios from "axios";

export default function ChangePasswordModal({ onClose }) {
  const { token, setTokenData } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const RegisterSchema = z
    .object({
      password: z
        .string()
        .nonempty("password is Required")
        .regex(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          "requiring at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character",
        ),
      newPassword: z
        .string()
        .nonempty("password is Required")
        .regex(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          "requiring at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character",
        ),
      rePassword: z.string().nonempty("password is Required"),
    })
    .refine(
      (data) => {
        return data.newPassword === data.rePassword;
      },
      { error: "Confirm password not Match", path: ["rePassword"] },
    );

  const { handleSubmit, register, formState } = useForm({
    defaultValues: {
      password: "",
      newPassword: "",
      rePassword: "",
    },
    resolver: zodResolver(RegisterSchema),
  });

  function SendRegisterApi({ password, newPassword }) {
    const readyValues = { password, newPassword };

    return axios.patch(
      "https://route-posts.routemisr.com/users/change-password",
      readyValues,
      { headers: { token: token } },
    );
  }
  const { mutate, isPending } = useMutation({
    mutationFn: SendRegisterApi,
    onSuccess: (data) => {
      toast.success(data.data.message || "Password updated successfully");
      setTokenData(data.data.data.token);
      queryClient.invalidateQueries();
      onClose();
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || err.message);
    },
  });
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Change password"
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
              <LockKeyhole size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Change password
              </h2>
              <p className="text-xs text-gray-500">
                Update your account password.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="cursor-pointer rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit(mutate)}>
          <div className="space-y-5 p-6">
            {/* Current Password */}
            <div>
              <label
                htmlFor="currentPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Current password
              </label>

              <div className="relative">
                <KeyRound
                  size={18}
                  className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="currentPassword"
                  type="password"
                  {...register("password")}
                  autoComplete="current-password"
                  placeholder="Enter current password"
                  className="w-full rounded-xl border border-gray-200 py-3 pr-4 pl-10 text-sm outline-none transition focus:border-emerald-600 focus:ring-3 focus:ring-emerald-100"
                />
              </div>
              {formState.errors["password"]?.message && (
                <p className="field-error" role="alert">
                  {formState.errors["password"]?.message}!
                </p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label
                htmlFor="newPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                New password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="newPassword"
                  type="password"
                  {...register("newPassword")}
                  autoComplete="new-password"
                  placeholder="Enter new password"
                  className="w-full rounded-xl border border-gray-200 py-3 pr-4 pl-10 text-sm outline-none transition focus:border-emerald-600 focus:ring-3 focus:ring-emerald-100"
                />
              </div>
              {formState.errors["newPassword"]?.message && (
                <p className="field-error" role="alert">
                  {formState.errors["newPassword"]?.message}!
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Confirm new password
              </label>

              <div className="relative">
                <ShieldCheck
                  size={18}
                  className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="confirmPassword"
                  type="password"
                  {...register("rePassword")}
                  autoComplete="new-password"
                  placeholder="Confirm new password"
                  className="w-full rounded-xl border border-gray-200 py-3 pr-4 pl-10 text-sm outline-none transition focus:border-emerald-600 focus:ring-3 focus:ring-emerald-100"
                />
              </div>
              {formState.errors["rePassword"]?.message && (
                <p className="field-error" role="alert">
                  {formState.errors["rePassword"]?.message}!
                </p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-4">
            <button
              type="button"
              disabled={isPending}
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 active:scale-95"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-95"
            >
              <LockKeyhole size={16} />
              {isPending ? "Updating..." : "Update password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
