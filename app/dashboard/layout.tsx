"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
    }) {
    const router = useRouter();
    const handleLogout = async () => {
      const res=await fetch("/api/logout", {
        method: "POST",
      });
        if (res.ok) {
            router.push("/login");
        }
    }
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col p-4">
        <h2 className="text-2xl font-bold mb-6 text-center">Dashboard</h2>
        <nav className="flex flex-col space-y-2">
          <Link
            href="/dashboard/posts"
            className="hover:bg-gray-800 p-2 rounded transition"
          >
            posts
          </Link>
          <Link
            href="/dashboard/users"
            className="hover:bg-gray-800 p-2 rounded transition"
          >
            Users
          </Link>
          <Link
            href="/dashboard/settings"
            className="hover:bg-gray-800 p-2 rounded transition"
          >
            Settings
          </Link>
                  <Button
                      onClick={handleLogout}
            className="mt-auto bg-red-500 hover:bg-red-600 p-2 rounded text-center transition"
          >
            Logout
          </Button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
