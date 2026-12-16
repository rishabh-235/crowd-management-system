import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <div
      className="relative flex w-full items-end justify-end bg-gray-100 p-4 sm:p-8 lg:p-12"
      style={{
        minHeight: '100vh',
        backgroundImage: "url('/images/crowd_image.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-slate-950/10" />
      <div className="relative w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  )
}
