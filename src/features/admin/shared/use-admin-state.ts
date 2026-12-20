import { useEffect, useState } from "react";
import { getAdminState, ensureAdminState, resetAdminState } from "@/features/admin/admin.repository";
import { getCurrentUser } from "@/lib/api";
import type { AdminState } from "@/types/admin";

/** Subscribe pages to the API-backed state cache. */
export function useAdminState(): AdminState {
  const [state, setState] = useState(getAdminState);
  useEffect(() => {
    const update = () => setState(getAdminState());
    const authChanged = () => {
      if (getCurrentUser()) void ensureAdminState().catch(() => undefined);
      else resetAdminState();
    };
    if (getCurrentUser()) void ensureAdminState().catch(() => undefined);
    window.addEventListener("dermarin-admin-change", update);
    window.addEventListener("dermarin-auth-change", authChanged);
    return () => {
      window.removeEventListener("dermarin-admin-change", update);
      window.removeEventListener("dermarin-auth-change", authChanged);
    };
  }, []);
  return state;
}

