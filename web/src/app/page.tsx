import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import LoginPage from "./login/page";
import Home from "@/components/design/Home";

export default async function HomePage() {
    const session = await getServerSession(authOptions);

    if (session) {
        return <Home name={session.user?.name ?? session.user?.email?.split("@")[0] ?? "Player"} />;
    }

    return <LoginPage />;
}
