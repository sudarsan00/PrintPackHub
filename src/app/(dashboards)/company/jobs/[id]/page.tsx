import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect, notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import ApplicationStatusSelect from "./ApplicationStatusSelect";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CompanyJobDetailsPage({ params }: { params: { id: string } }) {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "COMPANY") {
        redirect("/login");
    }

    const { id } = await params;

    const job = await prisma.job.findUnique({
        where: {
            id,
            company: {
                userId: session.user.id,
            },
        },
        include: {
            interactions: {
                include: {
                    jobSeeker: true,
                },
                orderBy: {
                    createdAt: "desc",
                },
            },
        },
    });

    if (!job) {
        notFound();
    }

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="flex items-center gap-4 mb-8">
                <Link href="/company/dashboard">
                    <Button variant="outline">← Back to Dashboard</Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold">{job.title}</h1>
                    <p className="text-muted-foreground">{job.location} • {job.jobType}</p>
                </div>
            </div>

            <div className="bg-card border rounded-xl shadow-sm p-6 mb-8">
                <h2 className="text-xl font-bold mb-4">Job Status</h2>
                <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${job.isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {job.isOpen ? "Open" : "Closed"}
                    </span>
                    <span className="text-muted-foreground">{job.interactions.length} Candidates</span>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">Interested Candidates (Interactions)</h2>
            {job.interactions.length === 0 ? (
                <div className="text-center p-12 bg-muted/30 rounded-lg border border-dashed">
                    <h3 className="text-xl font-medium">No interactions yet</h3>
                    <p className="text-muted-foreground mt-2">When you shortlist or request interviews, they will appear here.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {job.interactions.map((interaction) => (
                        <div key={interaction.id} className="p-6 bg-card border rounded-lg shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h3 className="text-xl font-bold">{interaction.jobSeeker.fullName}</h3>
                                <p className="text-muted-foreground mb-2">{interaction.jobSeeker.location} • {interaction.jobSeeker.experience} YOE</p>
                                <div className="text-sm">
                                    <span className="font-semibold">Skills:</span> {interaction.jobSeeker.skills}
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
                                <div className="text-sm text-muted-foreground">
                                    Updated {new Date(interaction.updatedAt).toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-2 w-full md:w-auto">
                                    <a href={interaction.jobSeeker.resumeUrl || "#"} target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" size="sm">View Resume</Button>
                                    </a>
                                    <ApplicationStatusSelect applicationId={interaction.id} currentStatus={interaction.status} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
