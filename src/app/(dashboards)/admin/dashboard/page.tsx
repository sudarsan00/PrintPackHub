import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import AdminActions from "./AdminActions";

export default async function AdminDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
        redirect("/login");
    }

    // Real-time Database Counts
    const [userCount, companyCount, jobCount, interactionCount] = await Promise.all([
        prisma.jobSeekerProfile.count(),
        prisma.companyProfile.count(),
        prisma.job.count(),
        prisma.interaction.count(),
    ]);

    const unapprovedCompanies = await prisma.companyProfile.findMany({
        where: { isApproved: false },
        include: { user: true }
    });

    const recentJobs = await prisma.job.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { company: true }
    });

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h3 className="text-muted-foreground font-medium mb-1">Total Seekers</h3>
                    <p className="text-4xl font-bold">{userCount}</p>
                </div>
                <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h3 className="text-muted-foreground font-medium mb-1">Total Companies</h3>
                    <p className="text-4xl font-bold">{companyCount}</p>
                </div>
                <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h3 className="text-muted-foreground font-medium mb-1">Total Jobs</h3>
                    <p className="text-4xl font-bold">{jobCount}</p>
                </div>
                <div className="bg-card border rounded-xl p-6 shadow-sm">
                    <h3 className="text-muted-foreground font-medium mb-1">Company Interactions</h3>
                    <p className="text-4xl font-bold">{interactionCount}</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Pending Companies */}
                <div>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        Pending Company Approvals
                        <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full">{unapprovedCompanies.length}</span>
                    </h2>
                    {unapprovedCompanies.length === 0 ? (
                        <div className="p-8 border rounded-xl text-center text-muted-foreground bg-slate-50">
                            All companies are approved.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {(unapprovedCompanies as any[]).map((company: any) => (
                                <div key={company.id} className="p-4 border rounded-xl bg-card flex justify-between items-center shadow-sm">
                                    <div>
                                        <h4 className="font-bold">{company.companyName}</h4>
                                        <p className="text-sm text-muted-foreground">{company.user.email} • {company.location}</p>
                                    </div>
                                    <AdminActions actionType="approveCompany" entityId={company.id} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Recent Jobs Management */}
                <div>
                    <h2 className="text-2xl font-bold mb-4">Recent Job Postings</h2>
                    <div className="space-y-4">
                        {(recentJobs as any[]).map((job: any) => (
                            <div key={job.id} className="p-4 border rounded-xl bg-card flex justify-between items-center shadow-sm">
                                <div>
                                    <h4 className="font-bold">{job.title}</h4>
                                    <p className="text-sm text-muted-foreground">{job.company.companyName} • {job.location}</p>
                                </div>
                                <AdminActions actionType="deleteJob" entityId={job.id} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
