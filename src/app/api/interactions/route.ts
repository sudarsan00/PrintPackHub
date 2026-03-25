import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== "COMPANY") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { jobSeekerId, companyId, jobId, status, proposedDate, notes } = body;

        // Basic validation
        if (!jobSeekerId || !companyId || !status) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Verify company owns this companyId
        const companyProfile = await prisma.companyProfile.findUnique({
            where: { userId: session.user.id }
        });

        if (!companyProfile || companyProfile.id !== companyId) {
            return NextResponse.json({ error: "Unauthorized action for this company" }, { status: 403 });
        }

        // Verify job belongs to company if jobId provided
        let safeJobId = jobId === "GENERAL" ? undefined : jobId;
        if (safeJobId) {
            const job = await prisma.job.findUnique({ where: { id: safeJobId } });
            if (!job || job.companyId !== companyId) {
                return NextResponse.json({ error: "Invalid Job ID" }, { status: 400 });
            }
        }

        const newInteraction = await prisma.interaction.create({
            data: {
                jobSeekerId,
                companyId,
                jobId: safeJobId,
                status,
                proposedDate: proposedDate || null,
                notes: notes || null
            }
        });

        return NextResponse.json({ message: "Interaction created successfully", interaction: newInteraction }, { status: 201 });
    } catch (error) {
        console.error("Error creating interaction:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
