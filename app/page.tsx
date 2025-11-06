"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter();
  const handleDashboard = () => {
    router.push("/dashboard");
  }
  return (
    <>
      <div className="container mt-10">
        <div className="text-3xl text-center">welcom to home page</div>
        <div className="flex justify-center ">
          <Button
            onClick={() => handleDashboard()}
            className="text-center">Go to dashboard</Button>
        </div>
      </div>
    </>
  );
}
