import { Button } from "@/components/ui/button";
import Image from "next/image";
import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <h1 className="text-2xl font-semibold">Welcome to the Home Page</h1>
      <div className="flex items-center justify-center gap-2">
        <OrganizationSwitcher />
        <UserButton />
      </div>
    </div>
  );
}
