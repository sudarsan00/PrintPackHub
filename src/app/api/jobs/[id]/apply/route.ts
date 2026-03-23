import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "JOB_SEEKER") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id: jobId } = await params;

        // Get the job seeker profile ID
        const profile = await prisma.jobSeekerProfile.findUnique({
            where: { userId: session.user.id },
        });

        if (!profile) {
            return NextResponse.json({ error: "Seeker profile not found" }, { status: 404 });
        }

        // Check if job exists and is open
        const job = await prisma.job.findUnique({
            where: { id: jobId },
        });

        if (!job || !job.isOpen) {
            return NextResponse.json({ error: "Job is closed or does not exist" }, { status: 400 });
        }

        // Create application
        const application = await prisma.application.create({
            data: {
                jobId,
                jobSeekerId: profile.id,
                status: "APPLIED",
            },
        });

        return NextResponse.json({ success: true, application }, { status: 201 });

    } catch (error: any) {
        if (error.code === 'P2002') { // Unique constraint violation (already applied)
            return NextResponse.json({ error: "You have already applied for this job." }, { status: 400 });
        }
        console.error("Apply Error: ", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
