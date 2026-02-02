import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center">
      <div className="w-full ">
        <LoginForm />
      </div>
    </div>
  );
}
