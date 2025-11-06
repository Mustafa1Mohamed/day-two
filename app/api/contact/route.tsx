import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
export const prisma = new PrismaClient();
export async function POST(request: Request) {
    const data = await request.json();
    const { name, email, message } = data;
    if(!name || !email || !message) {
        return new Response(JSON.stringify({ error: "Missing required fields" }), {
            status: 400,
        });
    }
    
    const contact = await prisma.contact.create({
      data: { name, email, message },
    });
    return NextResponse.json({ success: true, contact }, { status: 201 });
}

export async function GET(request:Request) {
    const contacts = await prisma.contact.findMany({
        orderBy: {
            createdAt: "asc",
        },
    });
    return NextResponse.json({ contacts });
    
}