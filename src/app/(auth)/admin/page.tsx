"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await signIn("credentials", {
                redirect: false,
                email,
                password,
            });

            if (res?.error) {
                toast.error("Invalid credentials or unauthorized.");
            } else {
                toast.success("Admin logged in successfully!");
                router.push("/admin/dashboard");
                router.refresh();
            }
        } catch (err) {
            toast.error("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDemoFill = () => {
        setEmail("admin@printpackjobs.com");
        setPassword("admin123");
    };

    return (
        <div className="flex h-[calc(100vh-4rem)] items-center justify-center p-4 bg-slate-900">
            <Card className="w-full max-w-md border-slate-800 bg-slate-950 text-slate-100 shadow-2xl">
                <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-bold tracking-tight text-white">Admin Portal</CardTitle>
                    <CardDescription className="text-slate-400">
                        Secure login for PrintPackJobs administrators
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-200">Admin Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="admin@domain.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password" className="text-slate-200">Password</Label>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="bg-slate-900 border-slate-700 text-white"
                            />
                        </div>

                        <div className="pt-2 flex justify-end">
                            <Button type="button" variant="ghost" size="sm" className="text-xs text-slate-400 hover:text-white" onClick={handleDemoFill}>
                                Auto-fill Demo Admin
                            </Button>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4 border-t border-slate-800 pt-6">
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white border-0" disabled={isLoading}>
                            {isLoading ? "Authenticating..." : "Access System"}
                        </Button>
                        <div className="text-sm text-center text-slate-500">
                            Return to <Link href="/" className="font-medium text-blue-400 hover:text-blue-300 hover:underline">Public Site</Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
