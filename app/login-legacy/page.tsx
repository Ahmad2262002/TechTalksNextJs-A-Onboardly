// "use client" tells Next.js this component runs in the browser
// We need this because we use useState (React state)
"use client";

// Import useState hook from React
// useState lets us store and update data in our component
import { useState } from "react";
import { loginSchema } from "@/lib/loginSchema";

export default function LoginPage() {
  // ============================================
  // 📦 STATE VARIABLES
  // ============================================
  // useState creates a variable that can change over time
  // When state changes, React re-renders (updates) the page

  // Store error messages to show to the user
  // "" means no error, any text means there's an error
  const [error, setError] = useState("");

  // ============================================
  // 🔄 FORM SUBMIT HANDLER
  // ============================================
  // This function runs when user clicks the Login button
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // Prevent the page from refreshing (default form behavior)
    e.preventDefault();

    // Clear any previous error messages
    setError("");

    // ============================================
    // 📝 STEP 1: GET FORM DATA
    // ============================================
    // FormData is a built-in browser API to read form inputs
    const formData = new FormData(e.currentTarget);

    // Create an object with the form values
    // formData.get("email") gets the value from input with name="email"
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    // ============================================
    // ✅ STEP 2: VALIDATE WITH ZOD
    // ============================================
    // safeParse() checks if data matches our schema rules
    // It returns an object with success: true/false
    const result = loginSchema.safeParse(data);

    // If validation failed, show the error and stop
    if (!result.success) {
      // Get the first error message from Zod
      setError(result.error.issues[0].message);
      return; // Stop here, don't continue to server
    }

    // ============================================
    // 🌐 STEP 3: SEND TO SERVER
    // ============================================
    // If validation passed, send data to our API endpoint
    const res = await fetch("/api/login", {
      method: "POST", // POST = sending data to server
      headers: { "Content-Type": "application/json" }, // Tell server we're sending JSON
      body: JSON.stringify(result.data), // Convert object to JSON string
    });

    // Check if server returned an error
    if (!res.ok) {
      // Get the error message from server response
      const errorData = await res.json();
      setError(errorData.message);
      return;
    }

    // Success! Show alert (in real app, redirect to dashboard)
    alert("Login successful! 🎉");
  }

  // ============================================
  // 🎨 RENDER THE UI (what user sees)
  // ============================================
  return (
    // Container: centers the form on screen
    <div className="min-h-screen flex items-center justify-center">
      {/* Form card with dark background */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-8 rounded-lg w-80"
      >
        {/* Page title */}
        <h1 className="text-2xl font-bold text-white mb-6 text-center">
          Login
        </h1>

        {/* Email input field */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 bg-gray-800 text-white rounded border border-gray-700"
        />

        {/* Password input field */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 bg-gray-800 text-white rounded border border-gray-700"
        />

        {/* Show error message if there is one */}
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full p-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}