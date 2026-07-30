import { useState } from "react";
import Topbar from "./Topbar";
import LoginModal from "../auth/LoginModal";
import RegisterModal from "../auth/RegisterModal";

export default function Layout({ children }) {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="min-h-screen bg-cine-bg">

      <Topbar
        onSignInClick={() => setShowLogin(true)}
      />

      <main className="mx-auto max-w-7xl px-8 py-10">
        {children}
      </main>

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          switchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {showRegister && (
        <RegisterModal
          onClose={() => setShowRegister(false)}
          switchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}

    </div>
  );
}