import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import cloud1 from "../assets/bg-assets/cloud1.png";
import cloud2 from "../assets/bg-assets/cloud2.png";

// ==================== ICONS ====================
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.66 15.63 16.88 16.8 15.72 17.58V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4"/>
    <path d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.72 17.58C14.74 18.24 13.48 18.64 12 18.64C9.14 18.64 6.71 16.71 5.84 14.12H2.16V16.97C3.97 20.57 7.71 23 12 23Z" fill="#34A853"/>
    <path d="M5.84 14.12C5.62 13.46 5.5 12.75 5.5 12C5.5 11.25 5.62 10.54 5.84 9.88V7.03H2.16C1.42 8.51 1 10.2 1 12C1 13.8 1.42 15.49 2.16 16.97L5.84 14.12Z" fill="#FBBC05"/>
    <path d="M12 5.36C13.62 5.36 15.07 5.92 16.22 7.01L19.36 3.87C17.45 2.09 14.97 1 12 1C7.71 1 3.97 3.43 2.16 7.03L5.84 9.88C6.71 7.29 9.14 5.36 12 5.36Z" fill="#EA4335"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09 22C7.78 22.05 6.8 20.68 5.96 19.47C4.25 17.02 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.83 11.32 7.73 12.11 7.73C12.89 7.73 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.08 16.74 19.67 18.11 18.71 19.5ZM16.02 4.2C16.75 3.32 17.24 2.08 17.11 0.84C16.05 0.88 14.73 1.55 13.97 2.43C13.3 3.12 12.72 4.38 12.88 5.61C14.07 5.7 15.3 5.05 16.02 4.2Z"/>
  </svg>
);

const WalletIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F3BA2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 13v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6H3z" />
    <circle cx="16" cy="16" r="2" fill="#F3BA2F" />
  </svg>
);

const EyeIcon = ({ open }: { open: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {open ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    )}
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// ==================== AUTH CONTAINER COMPONENT ====================
export function AuthPage({ type, onSwitchType }: { type: "login" | "signup"; onSwitchType: (newType: "login" | "signup") => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successToast, setSuccessToast] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Password strength check
  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNum = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const score = [hasMinLen, hasUpper, hasNum, hasSpecial].filter(Boolean).length;

  const strengthColor =
    score === 0 ? "bg-white/10" :
    score === 1 ? "bg-rose-500" :
    score === 2 ? "bg-amber-500" :
    score === 3 ? "bg-blue-400" : "bg-emerald-500";
  const strengthText =
    score === 0 ? "Password Strength" :
    score === 1 ? "Weak" :
    score === 2 ? "Fair" :
    score === 3 ? "Good" : "Excellent";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === "signup" && !agreeTerms) {
      alert("Please agree to the Terms & Privacy Policy to continue.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessToast(type === "login" ? "Successfully logged in! Redirecting..." : "Account created successfully! Welcome to Askew.");
      setTimeout(() => {
        window.location.hash = "dashboard";
      }, 1500);
    }, 1500);
  };

  const handleSocialAuth = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessToast(`Connected securely with ${provider}! Redirecting...`);
      setTimeout(() => {
        window.location.hash = "dashboard";
      }, 1500);
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative px-4 pt-32 pb-24 overflow-hidden font-['Sora',sans-serif]">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-rose-500/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/25 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Background Floating Clouds */}
      <motion.img
        src={cloud1}
        alt=""
        initial={{ y: 0 }}
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[-5%] w-[45%] opacity-40 -z-10 pointer-events-none max-md:hidden"
      />
      <motion.img
        src={cloud2}
        alt=""
        initial={{ y: 0 }}
        animate={{ y: [15, -15, 15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-[-10%] w-[50%] opacity-35 -z-10 pointer-events-none max-md:hidden"
      />

      {/* Success Toast Notification */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-28 z-50 flex items-center gap-3 bg-emerald-500/90 text-white px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-xl border border-emerald-400 font-semibold"
          >
            <CheckIcon />
            {successToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Glassmorphic Card */}
      <motion.div
        key={type}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full max-w-[540px] bg-white/15 backdrop-blur-[20px] border border-white/25 rounded-[32px] p-10 max-sm:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.3)] relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div className="inline-block px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold uppercase tracking-wider mb-4">
            {type === "login" ? "Welcome Back" : "Start Earning"}
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-2 text-shadow-sm">
            {type === "login" ? "Access Your Dashboard" : "Claim Your Cashback"}
          </h1>
          <p className="text-white/80 text-sm md:text-base font-medium">
            {type === "login"
              ? "Monitor your automated trade cashbacks and withdraw anytime."
              : "Free forever. No deposits. Connect once and earn on every trade."}
          </p>
        </div>

        {/* Social Auth Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            type="button"
            onClick={() => handleSocialAuth("Google")}
            className="flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-xl transition-all duration-200 shadow-md group"
          >
            <GoogleIcon />
            <span className="text-xs font-semibold text-white/90 group-hover:text-white hidden sm:inline">Google</span>
          </button>
          <button
            type="button"
            onClick={() => handleSocialAuth("Apple")}
            className="flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-xl transition-all duration-200 shadow-md group"
          >
            <AppleIcon />
            <span className="text-xs font-semibold text-white/90 group-hover:text-white hidden sm:inline">Apple</span>
          </button>
          <button
            type="button"
            onClick={() => handleSocialAuth("Crypto Wallet")}
            className="flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-xl transition-all duration-200 shadow-md group"
          >
            <WalletIcon />
            <span className="text-xs font-semibold text-white/90 group-hover:text-white hidden sm:inline">Wallet</span>
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-white/25" />
          <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">or continue with email</span>
          <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-white/25" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {type === "signup" && (
            <div>
              <label className="block text-xs font-bold text-white uppercase tracking-wider mb-1.5 ml-1">
                Full Name
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4">
                  <UserIcon />
                </span>
                <input
                  type="text"
                  required
                  placeholder="Alex Mercer"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 focus:border-white focus:ring-2 focus:ring-white/30 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-white/60 text-sm outline-none transition-all duration-200 shadow-inner"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-white uppercase tracking-wider mb-1.5 ml-1">
              Email Address
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-4">
                <MailIcon />
              </span>
              <input
                type="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/10 border border-white/20 focus:border-white focus:ring-2 focus:ring-white/30 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-white/60 text-sm outline-none transition-all duration-200 shadow-inner"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5 ml-1">
              <label className="text-xs font-bold text-white uppercase tracking-wider">
                Password
              </label>
              {type === "login" && (
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset link sent to your email."); }} className="text-xs text-white font-semibold hover:underline">
                  Forgot password?
                </a>
              )}
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-4">
                <LockIcon />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/10 border border-white/20 focus:border-white focus:ring-2 focus:ring-white/30 rounded-xl pl-11 pr-12 py-3.5 text-white placeholder-white/60 text-sm outline-none transition-all duration-200 shadow-inner"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-white/60 hover:text-white transition-colors"
                aria-label="Toggle password visibility"
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>

          {/* Password Strength Meter (Signup Only) */}
          {type === "signup" && password.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <div className="flex gap-1.5 h-1.5">
                <div className={`flex-1 rounded-full transition-colors duration-300 ${password.length > 0 ? strengthColor : "bg-white/10"}`} />
                <div className={`flex-1 rounded-full transition-colors duration-300 ${score >= 2 ? strengthColor : "bg-white/10"}`} />
                <div className={`flex-1 rounded-full transition-colors duration-300 ${score >= 3 ? strengthColor : "bg-white/10"}`} />
                <div className={`flex-1 rounded-full transition-colors duration-300 ${score >= 4 ? strengthColor : "bg-white/10"}`} />
              </div>
              <div className="flex justify-between text-[11px] text-white/80 px-1 font-medium">
                <span>{strengthText}</span>
                <span>{score === 4 ? "Ready to earn 🚀" : "8+ chars, uppercase, number & symbol"}</span>
              </div>
            </div>
          )}

          {/* Additional Options */}
          <div className="flex items-center justify-between pt-2">
            {type === "login" ? (
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-white/30 bg-white/10 text-[#ff6b6b] focus:ring-[#ff6b6b]/30 focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-xs font-semibold text-white/90 group-hover:text-white transition-colors">
                  Remember my session
                </span>
              </label>
            ) : (
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 rounded border-white/30 bg-white/10 text-[#ff6b6b] focus:ring-[#ff6b6b]/30 focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-xs font-semibold text-white/90 group-hover:text-white transition-colors leading-tight">
                  I agree to the <span className="text-white underline">Terms</span> & <span className="text-white underline">Privacy Policy</span>
                </span>
              </label>
            )}
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-[#ff6b6b] to-[#ee5a52] text-white font-bold text-base shadow-[0_10px_30px_rgba(255,107,107,0.35)] hover:shadow-[0_15px_40px_rgba(255,107,107,0.5)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : type === "login" ? (
              "Log in & Track Cashback"
            ) : (
              "Create Free Account"
            )}
          </motion.button>
        </form>

        {/* Footer Link */}
        <div className="text-center mt-8 pt-6 border-t border-white/20">
          <p className="text-xs text-white/80 font-medium">
            {type === "login" ? "Don't have an Askew account?" : "Already earning with Askew?"}{" "}
            <button
              type="button"
              onClick={() => onSwitchType(type === "login" ? "signup" : "login")}
              className="text-white font-extrabold hover:underline transition-all duration-150 ml-1"
            >
              {type === "login" ? "Sign up for free" : "Log in"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
