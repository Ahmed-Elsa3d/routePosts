import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import * as z from "zod";
import AuthLayout from "../../components/AuthLayout";

const signupFields = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    autoComplete: "name",
    placeholder: "Jane Doe",
  },
  {
    name: "username",
    label: "Username",
    type: "text",
    autoComplete: "username",
    placeholder: "Username (optional)",
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
    placeholder: "jane@example.com",
  },
  { name: "gender", label: "Gender" },
  {
    name: "dateOfBirth",
    label: "Date of birth",
    type: "date",
    autoComplete: "bday",
    rule: { valueAsDate: true },
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    autoComplete: "new-password",
    placeholder: "Enter a password",
  },
  {
    name: "rePassword",
    label: "Confirm password",
    type: "password",
    autoComplete: "new-password",
    placeholder: "Re-enter your password",
  },
];

export default function Signup() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const RegisterSchema = z
    .object({
      name: z
        .string()
        .nonempty("name Required")
        .min(3, "min char 3")
        .max(20, "max char 20"),
      username: z
        .string()
        .nonempty("username Required")
        .min(3, "min char 3")
        .max(20, "max char 20"),
      email: z.email("enter Valid Email"),
      gender: z.enum(["male", "female"]),

      dateOfBirth: z.date().refine(
        (value) => {
          const year = new Date(value).getFullYear();
          const nowYear = new Date().getFullYear();
          if (nowYear - year >= 16) {
            return true;
          } else {
            return false;
          }
        },
        { error: "min 16 year" },
      ),
      password: z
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
        return data.password === data.rePassword;
      },
      { error: "Confirm password not Match", path: ["rePassword"] },
    );

  const { handleSubmit, register, formState } = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(RegisterSchema),
  });

  async function SendRegisterApi(values) {
    try {
      setLoading(true);
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signup",
        values,
      );
      toast.success(data.message);
      setTimeout(() => {
        nav("/login");
      }, 2000);
    } catch (err) {
      toast.error(err.response.data.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Create your account" description="Join the RoutePosts community.">
    <form
      className="auth-fields signup-fields"
      onSubmit={handleSubmit(SendRegisterApi)}
    >
      {signupFields.map(({ name, label, rule, ...inputProps }) => (
        <div
          key={name}
          className={`field ${name === "email" ? "field-wide" : ""}`}
        >
          <label
            htmlFor={`signup-${name}`}
          >
            {label}
          </label>
          {name === "gender" ? (
            <select
              {...register(name)}
              id="signup-gender"
            >
              <option value="" disabled>
                Select gender
              </option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          ) : (
            <input
              {...register(name, rule)}
              {...inputProps}
              id={`signup-${name}`}
            />
          )}
          {formState.errors[name]?.message && (
            <p className="field-error" role="alert">
              {formState.errors[name]?.message}!
            </p>
          )}
        </div>
      ))}
      {loading ? (
        <button
          type="button"
          className="button button-primary field-wide"
        >
            <LoaderCircle className="motion-safe:animate-spin" size={19} aria-hidden="true" />
            Creating account…
        </button>
      ) : (
        <button
          type="submit"
          className="button button-primary field-wide"
        >
          Create account
        </button>
      )}
    </form>
    </AuthLayout>
  );
}
