"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";

export default function CheckinPage() {
  const params = useParams();
  const event = params.event as string;

  useEffect(() => {
    console.log("チェックイン:", event);
  }, [event]);

  return (
    <div className="h-screen flex items-center justify-center">
      <p className="text-xl">チェックイン: {event}</p>
    </div>
  );
}