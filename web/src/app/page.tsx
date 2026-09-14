import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import LandingPage from "./landing/page";
import Dashboard from "@/WebComponents/Dashboard";

export default async function HomePage() {
    const session = await getServerSession(authOptions);

    if (session) {
        return <Dashboard userEmail={session.user?.email ?? ""} />;
    }

    return <LandingPage />;
}
