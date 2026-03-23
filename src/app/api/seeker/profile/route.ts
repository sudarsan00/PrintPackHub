import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== "JOB_SEEKER") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const profile = await prisma.jobSeekerProfile.findUnique({
            where: { userId: session.user.id },
        });

        if (!profile) {
            return NextResponse.json({ error: "Profile not found" }, { status: 404 });
        }

        return NextResponse.json(profile);
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== "JOB_SEEKER") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { fullName, skills, experience, location, resumeUrl } = body;

        const profile = await prisma.jobSeekerProfile.update({
            where: { userId: session.user.id },
            data: {
                fullName,
                skills,
                experience: parseFloat(experience),
                location,
                ...(resumeUrl && { resumeUrl }),
            },
        });

        return NextResponse.json({ success: true, profile });
    } catch (error) {
        console.error("Profile Update Error: ", error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
