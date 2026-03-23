"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PostJobPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: "",
        location: "",
        jobType: "Full-time",
        experienceLevel: "2-5",
        salary: "",
        skills: "",
        description: "",
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await fetch("/api/jobs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (res.ok) {
                toast.success("Job posted successfully!");
                router.push("/company/dashboard");
                router.refresh();
            } else {
                toast.error(data.error || "Failed to post job");
            }
        } catch (err) {
            toast.error("An error occurred while posting");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4 md:p-8 max-w-3xl">
            <h1 className="text-3xl font-bold mb-8">Post a New Job</h1>

            <form onSubmit={handleSubmit} className="bg-card p-6 md:p-8 border rounded-xl shadow-sm space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="title">Job Title</Label>
                        <Input id="title" name="title" required value={formData.title} onChange={handleChange} placeholder="e.g. Graphic Designer" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" name="location" required value={formData.location} onChange={handleChange} placeholder="e.g. New York, NY or Remote" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="jobType">Job Type</Label>
                        <Select value={formData.jobType} onValueChange={(val) => setFormData(prev => ({ ...prev, jobType: val || "Full-time" }))}>
                            <SelectTrigger id="jobType">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Full-time">Full-time</SelectItem>
                                <SelectItem value="Part-time">Part-time</SelectItem>
                                <SelectItem value="Contract">Contract</SelectItem>
                                <SelectItem value="Internship">Internship</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="experienceLevel">Experience Level</Label>
                        <Select value={formData.experienceLevel} onValueChange={(val) => setFormData(prev => ({ ...prev, experienceLevel: val || "0-2" }))}>
                            <SelectTrigger id="experienceLevel">
                                <SelectValue placeholder="Select experience" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="0-2">0-2 Years</SelectItem>
                                <SelectItem value="2-5">2-5 Years</SelectItem>
                                <SelectItem value="5+">5+ Years</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="salary">Salary Range (Optional)</Label>
                        <Input id="salary" name="salary" value={formData.salary} onChange={handleChange} placeholder="e.g. $60,000 - $80,000" />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="skills">Required Skills (Comma separated)</Label>
                        <Input id="skills" name="skills" required value={formData.skills} onChange={handleChange} placeholder="e.g. Pre-press, Flexography, Adobe Illustrator" />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="description">Job Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            required
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the role, responsibilities, and requirements..."
                            className="min-h-[150px]"
                        />
                    </div>
                </div>

                <div className="flex justify-end pt-4 border-t">
                    <Button type="button" variant="ghost" className="mr-4" onClick={() => router.back()}>Cancel</Button>
                    <Button type="submit" size="lg" disabled={isLoading}>
                        {isLoading ? "Posting..." : "Post Job"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
