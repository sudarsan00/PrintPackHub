import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "COMPANY") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const body = await request.json();
        const { status } = body;

        if (!status) {
            return NextResponse.json({ error: "Status is required" }, { status: 400 });
        }

        // Verify company owns this job application
        const application = await prisma.application.findUnique({
            where: { id },
            include: {
                job: true,
            },
        });

        if (!application) {
            return NextResponse.json({ error: "Application not found" }, { status: 404 });
        }

        const companyProfile = await prisma.companyProfile.findUnique({
            where: { userId: session.user.id },
        });

        if (application.job.companyId !== companyProfile?.id) {
            return NextResponse.json({ error: "Unauthorized to modify this application" }, { status: 403 });
        }

        // Update status
        const updated = await prisma.application.update({
            where: { id },
            data: { status },
        });

        return NextResponse.json({ success: true, application: updated });

    } catch (error) {
        console.error("Update Application Status Error: ", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
