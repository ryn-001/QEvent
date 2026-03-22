"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CreateEventPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    
    if (status === "unauthenticated") {
      router.push("/events");
    }
  }, [status, router]);

  if (status === "loading") {
    return <div className="p-10 text-center">Loading session...</div>;
  }

  if (!session) return null;

  return (
    <div className="max-w-4xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">Create a New Event</h1>
      <div className="bg-white p-8 rounded-lg shadow-md border border-slate-200">
        <p className="text-slate-600 mb-4">
          Welcome, {session.user?.name}! Fill in the details below to host your event.
        </p>


        <div className="flex flex-col gap-4">
          <input type="text" placeholder="Event Title" className="border p-2 rounded" />
          <textarea placeholder="Description" className="border p-2 rounded" />
          <button className="bg-teal-600 text-white py-2 rounded font-bold">
            Submit Event
          </button>
        </div>
      </div>
    </div>
  );
}