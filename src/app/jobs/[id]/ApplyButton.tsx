"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ApplyButton({
    jobId,
    isSeeker,
    initialHasApplied
}: {
    jobId: string,
    isSeeker: boolean,
    initialHasApplied: boolean
}) {
    const [hasApplied, setHasApplied] = useState(initialHasApplied);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleApply = async () => {
        if (!isSeeker) {
            toast.info("Please log in as a Job Seeker to apply.");
            router.push("/login");
            return;
        }

        setIsLoading(true);
        try {
            const res = await fetch(`/api/jobs/${jobId}/apply`, {
                method: "POST",
            });

            const data = await res.json();
            if (res.ok) {
                toast.success("Application submitted successfully!");
                setHasApplied(true);
                router.refresh();
            } else {
                toast.error(data.error || "Failed to apply.");
            }
        } catch (e) {
            toast.error("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            size="lg"
            onClick={handleApply}
            disabled={hasApplied || isLoading}
            className={hasApplied ? "bg-green-600 hover:bg-green-700 opacity-100" : ""}
        >
            {isLoading ? "Applying..." : hasApplied ? "Applied ✓" : "Apply Now"}
        </Button>
    );
}
