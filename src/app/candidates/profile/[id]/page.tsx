import prisma from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import InitiateInteractionClient from "./InitiateInteractionClient";
import ManageInteractionClient from "./ManageInteractionClient";

export default async function CandidateProfilePage({ params }: { params: { id: string } }) {
    const { id } = await params;

    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "COMPANY") {
        redirect("/login");
    }

    const candidate = await prisma.jobSeekerProfile.findUnique({
        where: { id }
    });

    if (!candidate || candidate.isHired) {
        notFound();
    }

    const companyProfile = await prisma.companyProfile.findUnique({
        where: { userId: session.user.id },
        include: { jobs: { where: { isOpen: true } } }
    });

    if (!companyProfile) return <div>Company profile not found</div>;

    const existingInteraction = await prisma.interaction.findFirst({
        where: {
            companyId: companyProfile.id,
            jobSeekerId: id,
        },
        orderBy: { createdAt: "desc" }
    });

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-4xl">
            <Link href="/candidates" className="text-sm text-primary hover:underline mb-8 block">
                ← Back to Candidate Search
            </Link>

            <div className="bg-card rounded-xl border p-8 shadow-sm mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary text-4xl border-2 border-primary/20">
                            {candidate.fullName.charAt(0)}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold mb-2">{candidate.fullName}</h1>
                            <p className="text-xl text-muted-foreground">{candidate.location}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                    <div className="p-4 bg-muted/30 rounded-lg border">
                        <span className="text-sm text-muted-foreground block mb-1">Experience</span>
                        <span className="text-lg font-bold">{candidate.experience} Years</span>
                    </div>
                </div>

                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-semibold mb-4 border-b pb-2">Professional Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {candidate.skills.split(",").map((skill: string, i: number) => (
                                <Badge key={i} variant="secondary" className="text-sm px-3 py-1 bg-primary/5 text-primary border-primary/10">
                                    {skill.trim()}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-card border rounded-xl shadow-sm p-8 mt-8">
                <h2 className="text-2xl font-bold mb-6">Company Action</h2>
                {existingInteraction ? (
                    <ManageInteractionClient interaction={existingInteraction} />
                ) : (
                    <InitiateInteractionClient
                        candidateId={candidate.id}
                        companyId={companyProfile.id}
                        jobs={companyProfile.jobs}
                    />
                )}
            </div>
        </div>
    );
}
