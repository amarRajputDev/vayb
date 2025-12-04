// app/api/contact/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db"; // make sure this file exists as shown below

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body || {};
    
    // basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email and message are required." },
        { status: 400 }
      );
    }
    
    console.log("debug")
    if (typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // ✅ save to DB via Prisma (Supabase Postgres behind it)
    await prisma.contactMessage.create({
      data: {
        name: String(name),
        email: String(email),
        subject: subject ? String(subject) : null,
        message: String(message),
      },
    });

    return NextResponse.json(
      { message: "Thank you! We got your message." },
      { status: 201 }
    );
  } catch (error) {
    console.error("CONTACT_POST_ERROR", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
