import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function SeekerDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "JOB_SEEKER") {
        redirect("/login");
    }

    const profile = await prisma.jobSeekerProfile.findUnique({
        where: { userId: session.user.id },
        include: {
            applications: {
                include: {
                    job: {
                        include: { company: true }
                    }
                },
                orderBy: { appliedAt: "desc" }
            }
        }
    });

    if (!profile) return <div>Profile not found. Please ensure you have a job seeker profile.</div>;

    return (
        <div className="container mx-auto p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Welcome, {profile.fullName}</h1>
                <Link href="/seeker/profile">
                    <Button variant="outline">Edit Profile</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-6 bg-card border rounded-lg shadow-sm">
                    <h3 className="font-semibold text-lg text-muted-foreground">Applications Sent</h3>
                    <p className="text-4xl font-bold mt-2">{profile.applications?.length || 0}</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">My Applications</h2>
            {!profile.applications || profile.applications.length === 0 ? (
                <p className="text-muted-foreground">You haven&apos;t applied to any jobs yet.</p>
            ) : (
                <div className="space-y-4">
                    {profile.applications.map((app: any) => (
                        <div key={app.id} className="p-4 border rounded-lg shadow-sm flex justify-between items-center bg-card">
                            <div>
                                <h4 className="font-semibold text-lg">{app.job.title}</h4>
                                <p className="text-muted-foreground">{app.job.company.companyName}</p>
                            </div>
                            <div className="text-right flex items-center gap-3">
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {app.status.replace("_", " ")}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    {new Date(app.appliedAt).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
