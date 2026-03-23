"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SeekerProfilePage() {
    const [formData, setFormData] = useState({
        fullName: "",
        skills: "",
        experience: 0,
        location: "",
    });
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    useEffect(() => {
        // Fetch current profile data
        const fetchProfile = async () => {
            try {
                const res = await fetch("/api/seeker/profile");
                if (res.ok) {
                    const data = await res.json();
                    setFormData({
                        fullName: data.fullName || "",
                        skills: data.skills || "",
                        experience: data.experience || 0,
                        location: data.location || "",
                    });
                }
            } catch (e) {
                console.error("Failed to load profile", e);
            } finally {
                setIsFetching(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setResumeFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // In a real app we would use FormData to upload the file to S3/Blob
            // For this MVP, we mock the file upload and just save the other details.
            const payload = {
                ...formData,
                resumeUrl: resumeFile ? `/uploads/${resumeFile.name}` : undefined
            };

            const res = await fetch("/api/seeker/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                toast.success("Profile updated successfully!");
                if (resumeFile) {
                    toast.info(`Mock simulated upload of ${resumeFile.name} completed.`);
                }
            } else {
                toast.error("Failed to update profile.");
            }
        } catch (err) {
            toast.error("An error occurred while updating profile");
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) return <div className="p-8 text-center text-muted-foreground">Loading profile...</div>;

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8">Edit Your Profile</h1>

            <form onSubmit={handleSubmit} className="bg-card p-6 md:p-8 border rounded-xl shadow-sm space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" name="location" value={formData.location} onChange={handleChange} required placeholder="City, State" />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input id="experience" name="experience" type="number" step="0.5" value={formData.experience} onChange={handleChange} required />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="skills">Skills (Comma separated)</Label>
                    <Input id="skills" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. Offset Printing, Flexography, Adobe Suite" required />
                </div>

                <div className="space-y-2 pt-4 border-t">
                    <Label htmlFor="resume">Resume Upload (PDF/Word)</Label>
                    <Input id="resume" type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                    <p className="text-xs text-muted-foreground">Upload your latest resume to apply for jobs rapidly.</p>
                </div>

                <div className="flex justify-end pt-4">
                    <Button type="submit" size="lg" disabled={isLoading}>
                        {isLoading ? "Saving..." : "Save Profile"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
