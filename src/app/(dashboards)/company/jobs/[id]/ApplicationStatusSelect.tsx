"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const statuses = [
    "APPLIED",
    "UNDER_REVIEW",
    "SHORTLISTED",
    "INTERVIEW_SCHEDULED",
    "SELECTED",
    "REJECTED",
];

export default function ApplicationStatusSelect({
    applicationId,
    currentStatus
}: {
    applicationId: string;
    currentStatus: string;
}) {
    const [status, setStatus] = useState(currentStatus);
    const [isUpdating, setIsUpdating] = useState(false);
    const router = useRouter();

    const handleStatusChange = async (newStatus: string | null) => {
        if (!newStatus) return;
        setStatus(newStatus);
        setIsUpdating(true);
        try {
            const res = await fetch(`/api/interactions/${applicationId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });

            if (res.ok) {
                toast.success("Status updated!");
                router.refresh();
            } else {
                const data = await res.json();
                toast.error(data.error || "Failed to update status");
                setStatus(currentStatus); // revert
            }
        } catch (e) {
            toast.error("An error occurred");
            setStatus(currentStatus); // revert
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="w-[180px]">
            <Select value={status} onValueChange={handleStatusChange} disabled={isUpdating}>
                <SelectTrigger className={`h-9 ${status === 'REJECTED' ? 'bg-red-50 text-red-900 border-red-200' :
                    status === 'SELECTED' ? 'bg-green-50 text-green-900 border-green-200' :
                        status === 'APPLIED' ? 'bg-gray-50' : 'bg-blue-50 text-blue-900 border-blue-200'
                    }`}>
                    <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                    {statuses.map((s) => (
                        <SelectItem key={s} value={s}>
                            {s.replace("_", " ")}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
