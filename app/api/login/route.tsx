import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";
export const prisma = new PrismaClient();

export async function POST(request: Request) {
  const data = await request.json();
  const { email, password } = data;
  const user = await prisma.user.create({
    data: { email, password },
  });
  console.log(email, password);
  const token = jwt.sign({ email }, "secret");
  console.log(token);
  (await cookies()).set("token", token);
  return NextResponse.json({ token, user });
}

export async function GET() {
  const users = await prisma.user.findMany();
  return NextResponse.json({ users });
}
