import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function AuthShell({ title, children, footer }) {
  return (
    <div className="v-page-fade min-h-[80vh] grid grid-cols-1 md:grid-cols-2">
      <div className="hidden md:block relative overflow-hidden">
        <img src="/brand/hero-model.jpg" alt="Vanhiam" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,.4) 100%)" }} />
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <div className="v-eyebrow opacity-80">Vanhiam · Members</div>
          <p className="v-display mt-2" style={{ fontSize: 36, fontStyle: "italic" }}>Hand-tailored, just for you.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-16 md:py-24" style={{ background: "var(--v-bg)" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-[400px]"
        >
          <h1 className="v-display" style={{ fontSize: 44, fontStyle: "italic", fontWeight: 400 }}>{title}</h1>
          <div className="mt-8 space-y-4">{children}</div>
          <div className="mt-6 text-[13px] opacity-70 text-center">{footer}</div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <div data-testid="page-login">
      <AuthShell
        title="Welcome back."
        footer={<>New to Vanhiam? <Link to="/register" className="v-link">Create an account</Link></>}
      >
        <Input label="Email" type="email" id="email" />
        <Input label="Password" type="password" id="password" />
        <div className="flex items-center justify-between text-[12px]">
          <label className="flex items-center gap-2"><input type="checkbox" /> Remember me</label>
          <a href="#" className="v-link">Forgot password?</a>
        </div>
        <button className="v-cta w-full justify-center" data-testid="login-submit">Sign In</button>
      </AuthShell>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="v-eyebrow opacity-60 block mb-2" htmlFor={props.id}>{label}</label>
      <input
        {...props}
        data-testid={`auth-${props.id}`}
        className="w-full bg-transparent py-3 text-[15px] outline-none"
        style={{ borderBottom: "1px solid var(--v-ink)" }}
      />
    </div>
  );
}
