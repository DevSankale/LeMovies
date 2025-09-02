import { useAuth } from "../contexts/AuthContext";
import { signInWithGoogle, logout } from "../services/firebaseAuth";

export default function Login() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-neutral-100">
      <div className="p-8 rounded-2xl shadow-lg bg-neutral-900 w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold mb-6">🎬 LeMovies</h1>

        {!user ? (
          <>
            <p className="mb-4">Sign in to continue</p>
            <button
              onClick={signInWithGoogle}
              className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
            >
              Sign in with Google
            </button>
          </>
        ) : (
          <>
            <p className="mb-4">Welcome, {user.displayName || user.email} 👋</p>
            <button
              onClick={logout}
              className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
