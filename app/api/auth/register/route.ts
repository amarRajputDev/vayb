// app/api/auth/register/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { signJwt } from "@/lib/auth-jwt";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, username, password } = body || {};

    if (!email || !username || !password) {
      return NextResponse.json(
        { error: "Email, username and password are required." },
        { status: 400 }
      );
    }
    
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }
    
    // Check if user exists
    const existingByEmail = await prisma.user.findFirst({
      where: { email },
    });

    console.log("debug3--->", existingByEmail);
    
    if (existingByEmail) {
      return NextResponse.json(
        { error: "Email is already registered." },
        { status: 400 }
      );
    }

    const existingByUsername = await prisma.user.findFirst({
      where: { username },
    });

    if (existingByUsername) {
      return NextResponse.json(
        { error: "Username is already taken." },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        username,
        passwordHash,
      },
    });

    const token = await signJwt({
      userId: user.id,
      email: user.email,
    });

    const res = NextResponse.json(
      {
        message: "Account created successfully.",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          username: user.username,
        },
      },
      { status: 201 }
    );

    // Set httpOnly cookie
    res.cookies.set("vayb_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return res;
  } catch (err) {
    console.error("REGISTER_ERROR", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
