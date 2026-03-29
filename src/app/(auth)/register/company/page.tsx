"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { TermsAndConditionsModal } from "@/components/shared/TermsAndConditionsModal";
import { Checkbox } from "@/components/ui/checkbox";

export default function CompanyRegisterPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [error, setError] = useState("");

    const setRoleCookie = () => {
        document.cookie = "intended_role=COMPANY; path=/; max-age=300"; // 5 minutes validity
    };

    const handleOAuthSignIn = (provider: string) => {
        if (!acceptedTerms) {
            setError("Please accept the Terms and Conditions before continuing.");
            return;
        }
        setRoleCookie();
        signIn(provider, { callbackUrl: "/dashboard" });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!acceptedTerms) {
            setError("You must accept the terms and conditions.");
            return;
        }

        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;
        const confirmPassword = formData.get("confirmPassword") as string;
        const companyName = formData.get("companyName") as string;

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setIsLoading(false);
            return;
        }

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email,
                    password,
                    name: companyName, // For company users, we use companyName as the base user name initially
                    role: "COMPANY"
                }),
            });

            if (res.ok) {
                router.push("/login/company?registered=true");
            } else {
                const data = await res.json();
                setError(data.error || "An error occurred");
            }
        } catch (err) {
            setError("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4 bg-slate-50">
            <Card className="w-full max-w-lg border-slate-200 shadow-xl overflow-hidden">
                <div className="bg-linear-to-r from-emerald-600 to-teal-600 h-2 w-full"></div>
                <CardHeader className="space-y-1 text-center pb-6">
                    <CardTitle className="text-3xl font-bold tracking-tight text-slate-900">Employer Sign Up</CardTitle>
                    <CardDescription className="text-base text-slate-600">
                        Create an account to hire top talent in the industry.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5 px-8">
                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md border border-red-200">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="companyName" className="text-slate-700">Company Name</Label>
                            <Input id="companyName" name="companyName" placeholder="Acme Printing Corp" required className="bg-slate-50 focus:bg-white" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-700">Work Email</Label>
                            <Input id="email" name="email" type="email" placeholder="hr@acme.com" required className="bg-slate-50 focus:bg-white" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-slate-700">Password</Label>
                                <Input id="password" name="password" type="password" required className="bg-slate-50 focus:bg-white" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword" className="text-slate-700">Confirm Password</Label>
                                <Input id="confirmPassword" name="confirmPassword" type="password" required className="bg-slate-50 focus:bg-white" />
                            </div>
                        </div>

                        <div className="flex items-center space-x-2 pt-2">
                            <Checkbox
                                id="terms"
                                checked={acceptedTerms}
                                onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                            />
                            <Label htmlFor="terms" className="text-sm font-normal text-slate-600">
                                I accept the{" "}
                                <TermsAndConditionsModal>
                                    <span className="text-emerald-600 hover:underline cursor-pointer font-medium">Terms and Conditions</span>
                                </TermsAndConditionsModal>
                            </Label>
                        </div>

                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-md py-6 text-lg" disabled={isLoading || !acceptedTerms}>
                            {isLoading ? "Creating Account..." : "Create Employer Account"}
                        </Button>
                    </form>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-slate-300" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-3 text-slate-500 font-medium">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <Button variant="outline" type="button" onClick={() => handleOAuthSignIn("google")} className="bg-white shadow-sm hover:bg-slate-50 border-slate-200">
                            <svg className="h-5 w-5 mr-1" viewBox="0 0 24 24">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                            Google
                        </Button>
                        <Button variant="outline" type="button" onClick={() => handleOAuthSignIn("azure-ad")} className="bg-white shadow-sm hover:bg-slate-50 border-slate-200">
                            <svg className="h-5 w-5 mr-1 text-[#00a4ef]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z" />
                            </svg>
                            Microsoft
                        </Button>
                        <Button variant="outline" type="button" onClick={() => handleOAuthSignIn("linkedin")} className="bg-white shadow-sm hover:bg-slate-50 border-slate-200">
                            <svg className="h-5 w-5 mr-1 text-[#0a66c2]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                            LinkedIn
                        </Button>
                    </div>
                </CardContent>
                <CardFooter className="bg-slate-50 border-t border-slate-100 flex flex-col justify-center py-5">
                    <div className="text-sm text-center text-slate-600">
                        Already have an employer account?{" "}
                        <Link href="/login/company" className="font-semibold text-emerald-600 hover:text-emerald-800 hover:underline">
                            Log in here
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
