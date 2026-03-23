"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
    const { data: session, status } = useSession();
    const isLoading = status === "loading";

    const renderNavLinks = () => {
        if (isLoading) return null;

        if (!session?.user) {
            return (
                <div className="flex gap-4">
                    <Link href="/login">
                        <Button variant="outline">Log in</Button>
                    </Link>
                    <Link href="/register">
                        <Button>Sign up</Button>
                    </Link>
                </div>
            );
        }

        const { role } = session.user;
        let dashboardLink = "/dashboard";
        if (role === "JOB_SEEKER") dashboardLink = "/seeker/dashboard";
        else if (role === "COMPANY") dashboardLink = "/company/dashboard";
        else if (role === "ADMIN") dashboardLink = "/admin";

        return (
            <div className="flex items-center gap-4">
                {role === "JOB_SEEKER" && (
                    <Link href="/jobs" className="text-sm font-medium hover:text-primary">
                        Find Jobs
                    </Link>
                )}
                {role === "COMPANY" && (
                    <Link href="/candidates" className="text-sm font-medium hover:text-primary">
                        Find Candidates
                    </Link>
                )}
                <Link href={dashboardLink} className="text-sm font-medium hover:text-primary">
                    Dashboard
                </Link>
                <Button variant="ghost" onClick={() => signOut()}>
                    Sign out
                </Button>
            </div>
        );
    };

    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center space-x-2">
                    <span className="font-bold text-xl tracking-tight text-primary">PrintPackJobs</span>
                </Link>
                {renderNavLinks()}
            </div>
        </nav>
    );
}
