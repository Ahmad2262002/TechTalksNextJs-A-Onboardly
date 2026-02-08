// app/api/login/route.ts
import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/loginSchema";

export async function POST(req: Request) {
  const body = await req.json();

  // Server-side validation (always required)
  const result = loginSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { message: "Invalid data" },
      { status: 400 }
    );
  }

  const { email, password } = result.data;

  // Fake auth logic
  // Password "Test1234" has: uppercase (T), lowercase (est), number (1234)
  if (email !== "Ahmadalkadri2002@gmail.com" || password !== "Test1234") {
    return NextResponse.json(
      { message: "Wrong credentials" },
      { status: 401 }
    );
  }

  return NextResponse.json({ message: "Login Successful",

   }
  , { status: 200 });
}