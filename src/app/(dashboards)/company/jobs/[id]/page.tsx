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
            applications: {
                include: {
                    jobSeeker: true,
                },
                orderBy: {
                    appliedAt: "desc",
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
                    <span className="text-muted-foreground">{job.applications.length} Applicants</span>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">Applicants</h2>
            {job.applications.length === 0 ? (
                <div className="text-center p-12 bg-muted/30 rounded-lg border border-dashed">
                    <h3 className="text-xl font-medium">No applications yet</h3>
                    <p className="text-muted-foreground mt-2">When candidates apply, they will appear here.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {job.applications.map((app) => (
                        <div key={app.id} className="p-6 bg-card border rounded-lg shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h3 className="text-xl font-bold">{app.jobSeeker.fullName}</h3>
                                <p className="text-muted-foreground mb-2">{app.jobSeeker.location} • {app.jobSeeker.experience} YOE</p>
                                <div className="text-sm">
                                    <span className="font-semibold">Skills:</span> {app.jobSeeker.skills}
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
                                <div className="text-sm text-muted-foreground">
                                    Applied {new Date(app.appliedAt).toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-2 w-full md:w-auto">
                                    <a href={app.jobSeeker.resumeUrl || "#"} target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" size="sm">View Resume</Button>
                                    </a>
                                    <ApplicationStatusSelect applicationId={app.id} currentStatus={app.status} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
