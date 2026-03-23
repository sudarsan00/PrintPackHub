import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CompanyDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "COMPANY") {
        redirect("/login");
    }

    const profile = await prisma.companyProfile.findUnique({
        where: { userId: session.user.id },
        include: {
            jobs: {
                include: {
                    _count: {
                        select: { applications: true }
                    }
                },
                orderBy: { createdAt: "desc" }
            }
        }
    });

    if (!profile) return <div>Company profile not found. Please ensure your profile is set up.</div>;

    return (
        <div className="container mx-auto p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Company Dashboard</h1>
                    <p className="text-muted-foreground">{profile.companyName} Space</p>
                </div>
                <Link href="/company/jobs/new">
                    <Button>Post a New Job</Button>
                </Link>
            </div>

            <h2 className="text-2xl font-bold mb-4">Your Job Postings</h2>
            {!profile.jobs || profile.jobs.length === 0 ? (
                <p className="text-muted-foreground">You haven&apos;t posted any jobs yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {profile.jobs.map((job: any) => (
                        <div key={job.id} className="p-6 border rounded-lg shadow-sm bg-card hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-xl">{job.title}</h3>
                                {!job.isOpen && <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">Closed</span>}
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">{job.location} • {job.jobType}</p>
                            <div className="flex justify-between items-center border-t pt-4">
                                <span className="text-sm font-medium">
                                    {(job as any)._count?.applications || 0} Applicants
                                </span>
                                <Link href={`/company/jobs/${job.id}`}>
                                    <Button variant="outline" size="sm">Manage</Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
