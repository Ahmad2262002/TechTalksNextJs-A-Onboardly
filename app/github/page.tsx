import { auth, signIn, signOut } from "@/auth"

export default async function GitHubTestPage() {
  // Get the current session (null if not logged in)
  const session = await auth()

  return (
    <div style={{ padding: "50px", fontFamily: "Arial" }}>
      <h2>🔐 GitHub Auth Test Page</h2>
      <hr style={{ margin: "20px 0" }} />

      {session ? (
        // ✅ LOGGED IN - Show user info
        <div>
          <h1>Welcome, {session.user?.name}!</h1>
          <img 
            src={session.user?.image || ""} 
            alt="Profile" 
            width={80} 
            style={{ borderRadius: "50%" }} 
          />
          <p>Email: {session.user?.email}</p>
          
          <form action={async () => { "use server"; await signOut() }}> {/* this is a callback function */}
            <button type="submit" style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}>
              Sign Out
            </button>
          </form>
        </div>

      ) : (
        //  NOT LOGGED IN - Show login button
        <div>
          <h1>Not logged in</h1>
          <p>Click below to sign in with your GitHub account</p>
          
          <form action={async () => { "use server"; await signIn("github") }}>
            <button type="submit" style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}>
              Sign in with GitHub
            </button>
          </form>
        </div>
      )}
    </div>
  )
}