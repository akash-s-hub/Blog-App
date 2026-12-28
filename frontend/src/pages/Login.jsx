import { useForm } from "react-hook-form";
import { useNavigate, useLocation, Link } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import AuthCard from "../components/common/AuthCard";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await login(data);
      toast.success("Welcome back!");
      // send them back to wherever ProtectedRoute intercepted them, or home
      const redirectTo = location.state?.from?.pathname || "/";
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <AuthCard title="Welcome back" subtitle="Log in to write, like and comment.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="identifier" className="mb-1 block text-sm font-medium">Email or username</label>
          <input id="identifier" autoComplete="username" className="input"
            {...register("identifier", { required: "This field is required" })} />
          {errors.identifier && <p className="mt-1 text-xs text-red-500">{errors.identifier.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
          <input id="password" type="password" autoComplete="current-password" className="input"
            {...register("password", { required: "Password is required" })} />
          {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
        </div>

        <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        No account? <Link to="/register" className="text-indigo-500 hover:underline">Sign up</Link>
      </p>
    </AuthCard>
  );
}