import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function DashboardRedirect() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    // Redirect based on role
    switch (session.user.role) {
        case "JOB_SEEKER":
            redirect("/seeker/dashboard");
        case "COMPANY":
            redirect("/company/dashboard");
        case "ADMIN":
            redirect("/admin/dashboard");
        default:
            redirect("/login");
    }
}
