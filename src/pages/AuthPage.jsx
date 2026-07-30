import { useState } from "react";

import LoginModal from "../auth/LoginModal";
import RegisterModal from "../auth/RegisterModal";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <>
      {isRegister ? (
        <RegisterModal
          onClose={() => setIsRegister(false)}
          switchToLogin={() => setIsRegister(false)}
        />
      ) : (
        <LoginModal
          onClose={() => {}}
          switchToRegister={() => setIsRegister(true)}
        />
      )}
    </>
  );
}