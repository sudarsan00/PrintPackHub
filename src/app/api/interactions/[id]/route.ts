import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const role = session.user.role;
        const { id } = await params;
        const body = await request.json();
        const { status, notes, proposedDate } = body;

        if (!status) {
            return NextResponse.json({ error: "Status is required" }, { status: 400 });
        }

        // Fetch the interaction to verify ownership
        const interaction = await prisma.interaction.findUnique({
            where: { id },
            include: {
                company: true,
                jobSeeker: true,
                job: true
            }
        });

        if (!interaction) {
            return NextResponse.json({ error: "Interaction not found" }, { status: 404 });
        }

        // Verify ownership based on role
        if (role === "COMPANY" && interaction.company.userId !== session.user.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }
        if (role === "JOB_SEEKER" && interaction.jobSeeker.userId !== session.user.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        // Update the interaction status (and optionally notes/date if provided)
        const updatedInteraction = await prisma.interaction.update({
            where: { id },
            data: {
                status,
                ...(notes !== undefined && { notes: notes || null }),
                ...(proposedDate !== undefined && { proposedDate: proposedDate || null })
            }
        });

        // Mock Email Notification
        console.log(`[MOCK EMAIL NOTIFICATION]`);
        console.log(`To: ${role === "COMPANY" ? interaction.jobSeeker.fullName : interaction.company.companyName}`);
        console.log(`Subject: Update on your Interaction`);
        console.log(`Body: The status of the interaction for ${interaction.job?.title || "General Inquiry"} has been updated to ${status}.`);

        // Additional handling for 'SELECTED' status -> set isHired = true
        if (status === "SELECTED" && role === "COMPANY") {
            await prisma.jobSeekerProfile.update({
                where: { id: interaction.jobSeekerId },
                data: { isHired: true }
            });
        }

        if (interaction.status === "SELECTED" && status !== "SELECTED" && role === "COMPANY") {
            await prisma.jobSeekerProfile.update({
                where: { id: interaction.jobSeekerId },
                data: { isHired: false }
            });
        }

        return NextResponse.json({ message: "Status updated successfully", updatedInteraction });
    } catch (error) {
        console.error("Error updating interaction:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
