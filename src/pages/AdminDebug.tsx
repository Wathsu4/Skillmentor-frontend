import { useAuth } from "@/contexts/SimpleAuth";

export default function AdminDebug() {
  const auth = useAuth();

  return (
    <div className="p-8 bg-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Admin Debug Info</h1>
      <div className="space-y-4">
        <div className="p-4 bg-gray-100 rounded">
          <h3 className="font-semibold mb-2">Auth State:</h3>
          <pre className="text-sm">{JSON.stringify(auth, null, 2)}</pre>
        </div>

        <div className="p-4 bg-blue-100 rounded">
          <h3 className="font-semibold mb-2">Quick Actions:</h3>
          <div className="space-x-2">
            <button
              onClick={auth.signInAsAdmin}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Sign In as Admin
            </button>{" "}
            <button
              onClick={() => {
                if (auth.signInAsStudent) {
                  (auth.signInAsStudent as () => void)();
                }
              }}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Sign In as Student
            </button>
            <button
              onClick={auth.signOut}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Sign Out
            </button>
          </div>
        </div>

        <div className="p-4 bg-yellow-100 rounded">
          <h3 className="font-semibold mb-2">Navigation:</h3>
          <div className="space-x-2">
            <a href="/" className="text-blue-600 underline">
              Home
            </a>
            <a href="/admin" className="text-blue-600 underline">
              Admin Dashboard
            </a>
            <a href="/admin/create-class" className="text-blue-600 underline">
              Create Class
            </a>
            <a href="/admin/create-mentor" className="text-blue-600 underline">
              Create Mentor
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
