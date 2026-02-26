import { UserButton, useUser, SignInButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

const Navbar = () => {
  const { isSignedIn } = useUser();

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold text-indigo-600">
        <BrainCircuit size={32} />
        <span>AI SaaS</span>
      </Link>
      <div className="flex items-center gap-6">
        <Link to="/generate-article" className="text-gray-600 hover:text-indigo-600">Article</Link>
        <Link to="/generate-image" className="text-gray-600 hover:text-indigo-600">Image</Link>
        <Link to="/remove-background" className="text-gray-600 hover:text-indigo-600">Bg Removal</Link>
        <Link to="/analyze-resume" className="text-gray-600 hover:text-indigo-600">Resume</Link>
        {isSignedIn ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <SignInButton mode="modal">
            <button className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
              Sign In
            </button>
          </SignInButton>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
