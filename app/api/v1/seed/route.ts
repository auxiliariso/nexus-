import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    const existing = await db.user.findUnique({
      where: { email: "admin@forvac.com" },
    });

    if (existing) {
      return NextResponse.json({
        message: "Admin ya existe",
        email: "admin@forvac.com",
      });
    }

    const hashedPassword = await bcrypt.hash("nexus2024", 12);

    const user = await db.user.create({
      data: {
        name: "Administrador NEXUS",
        email: "admin@forvac.com",
        password: hashedPassword,
        role: "SUPER_ADMIN",
        area: "ADMIN",
        isActive: true,
      },
    });

    return NextResponse.json({
      message: "✅ Admin creado",
      email: user.email,
      password: "nexus2024",
    });
  } catch (error) {
    return NextResponse.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}