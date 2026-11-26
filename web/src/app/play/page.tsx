import Home from "@/components/design/Home";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function PlayPage() {
  const session = await getServerSession(authOptions);
  return (
    <Home
      name={
        session?.user?.name ?? session?.user?.email?.split("@")[0] ?? "Player"
      }
      startOpen
    />
  );
}
