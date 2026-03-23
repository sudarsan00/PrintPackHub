import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password, role, name, location } = body;

        if (!email || !password || !role) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                passwordHash: hashedPassword,
                role,
                ...(role === "JOB_SEEKER" && {
                    jobSeekerProfile: {
                        create: {
                            fullName: name || "User",
                            skills: "",
                            experience: 0,
                            location: location || "Unknown",
                        },
                    },
                }),
                ...(role === "COMPANY" && {
                    companyProfile: {
                        create: {
                            companyName: name || "Company Ltd.",
                            industry: "Printing/Packaging",
                            location: location || "Unknown",
                        },
                    },
                }),
            },
        });

        return NextResponse.json({
            user: { id: user.id, email: user.email, role: user.role }
        }, { status: 201 });

    } catch (error) {
        console.error("Registration Error: ", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
