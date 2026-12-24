import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import * as z from "zod";
import AuthLayout from "../../components/AuthLayout";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";

const loginFields = [
  {
    name: "login",
    label: "Email or username",
    type: "text",
    autoComplete: "username",
    placeholder: "Enter your email or username",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    autoComplete: "current-password",
    placeholder: "Enter your password",
  },
];

const loginSchema = z.object({
  login: z.string().trim().min(1, "Email or username is required"),
  password: z.string().min(1, "Password is required"),
});

export default function Login() {
  const { setTokenData } = useContext(AuthContext);
  const navigate = useNavigate();
  const { handleSubmit, register, formState } = useForm({
    defaultValues: { login: "", password: "" },
    resolver: zodResolver(loginSchema),
  });
  const { errors, isSubmitting } = formState;

  async function sendLoginApi(values) {
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        values,
      );

      toast.success(data.message || "Logged in successfully");
      setTokenData(data.data.token);
      setTimeout(() => {
        navigate("/posts");
      }, 2000);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not log in. Please try again.",
      );
    }
  }

  return (
    <AuthLayout
      title="Welcome back."
      description="Log in to continue the conversation."
    >
      <form className="auth-fields" onSubmit={handleSubmit(sendLoginApi)}>
        {loginFields.map(({ name, label, ...inputProps }) => {
          const error = errors[name]?.message;
          const id = `login-${name}`;

          return (
            <div key={name} className="field">
              <label htmlFor={id}>{label}</label>
              <input
                {...inputProps}
                {...register(name)}
                id={id}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
              />
              {error && (
                <p id={`${id}-error`} className="field-error" role="alert">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <button
          type="submit"
          className="button button-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                className="motion-safe:animate-spin"
                size={19}
                aria-hidden="true"
              />
              Logging in…
            </>
          ) : (
            "Log in"
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
