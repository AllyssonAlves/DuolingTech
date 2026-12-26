"use client";

import dynamic from "next/dynamic";

// React Admin only runs in the browser
export const AdminClient = dynamic(() => import("./app"), { ssr: false });
