"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function AdminActions({
    actionType,
    entityId
}: {
    actionType: "approveCompany" | "deleteJob";
    entityId: string;
}) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleAction = async () => {
        setIsLoading(true);
        try {
            if (actionType === "approveCompany") {
                const res = await fetch(`/api/admin/companies/${entityId}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ isApproved: true })
                });
                if (res.ok) {
                    toast.success("Company Approved!");
                } else {
                    toast.error("Failed to approve company.");
                }
            } else if (actionType === "deleteJob") {
                const confirmDelete = window.confirm("Are you sure you want to delete this job?");
                if (!confirmDelete) { setIsLoading(false); return; }

                const res = await fetch(`/api/admin/jobs/${entityId}`, {
                    method: "DELETE",
                });
                if (res.ok) {
                    toast.success("Job Deleted.");
                } else {
                    toast.error("Failed to delete job.");
                }
            }
            router.refresh();
        } catch (e) {
            toast.error("An error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            variant={actionType === "deleteJob" ? "destructive" : "default"}
            size="sm"
            onClick={handleAction}
            disabled={isLoading}
        >
            {isLoading ? "..." : actionType === "approveCompany" ? "Approve" : "Delete"}
        </Button>
    );
}
