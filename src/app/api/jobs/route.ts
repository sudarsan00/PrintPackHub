import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "COMPANY") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const profile = await prisma.companyProfile.findUnique({
            where: { userId: session.user.id },
        });

        if (!profile) {
            return NextResponse.json({ error: "Company profile not found" }, { status: 404 });
        }

        const body = await request.json();
        const { title, description, skills, experienceLevel, location, jobType, salary } = body;

        if (!title || !description || !skills || !experienceLevel || !location || !jobType) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const job = await prisma.job.create({
            data: {
                companyId: profile.id,
                title,
                description,
                skills,
                experienceLevel,
                location,
                jobType,
                industry: profile.industry,
                salary,
                isOpen: true,
            },
        });

        return NextResponse.json({ success: true, job }, { status: 201 });

    } catch (error) {
        console.error("Create Job Error: ", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
