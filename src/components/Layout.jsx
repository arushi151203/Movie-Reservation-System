import { useState } from "react";
import Topbar from "./Topbar";
// import SignInModal from "./SignInModal"; // build this in the Auth branch

export default function Layout({ children }) {
  const [signInOpen, setSignInOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cine-bg">
      <Topbar onSignInClick={() => setSignInOpen(true)} />

      <main className="mx-auto max-w-7xl px-8 py-10">{children}</main>

      {/* {signInOpen && <SignInModal onClose={() => setSignInOpen(false)} />} */}
    </div>
  );
}
