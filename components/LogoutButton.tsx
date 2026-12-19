"use client";
import { useRouter } from "next/navigation";

export function LogoutButton({ label }: { label: string }) {
  const router = useRouter();
  return (
    <button type="button" className="ghost" onClick={async () => { await fetch("/api/admin/login", { method: "DELETE" }); router.refresh(); }}>
      {label}
    </button>
  );
}
