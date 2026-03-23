import { withAuth } from "next-auth/middleware";

export default withAuth({
    pages: {
        signIn: "/login",
    },
});

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/seeker/:path*",
        "/company/:path*",
        "/admin/dashboard/:path*",
        "/jobs/:path*",
        "/candidates/:path*"
    ],
};
