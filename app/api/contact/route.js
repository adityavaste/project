import { connectMongoDB } from "@/lib/mongodb";
import Contact from "@/models/contact";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, contactNumber, message } = await req.json();
    console.log("📥 Incoming data:", name, contactNumber, message);

    await connectMongoDB();
    console.log("✅ Mongo connected");

    await Contact.create({ name, contactNumber, message });
    console.log("✅ Contact saved");

    return NextResponse.json({ message: "Message sent successfully!" }, { status: 201 });
  } catch (error) {
    console.error("❌ Error in POST /api/contact:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
