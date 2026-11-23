"use client";

import { useEffect, useState, type ReactNode } from "react";
import * as client from "./client";
import { useAccountContext } from "./AccountContext";

// Restores the signed-in user from the server session after a refresh (§5.4.3.3)
export default function Session({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState(true);
  const { setCurrentUser } = useAccountContext();
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const currentUser = await client.profile();
        setCurrentUser(currentUser);
      } catch {
        setCurrentUser(null);
      } finally {
        setPending(false);
      }
    };
    fetchProfile();
  }, [setCurrentUser]);
  if (pending) {
    return (
      <p id="wd-session-pending" className="p-4 text-neutral-500">
        Connecting to the Kambaz server…
      </p>
    );
  }
  return <>{children}</>;
}
