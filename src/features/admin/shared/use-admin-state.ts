import { useEffect, useState } from "react";
import { getAdminMockState } from "@/mocks/storage";
import type { AdminMockState } from "@/types/admin";

/** Subscribe pages to the mock repository; UI never reads localStorage directly. */
export function useAdminState(): AdminMockState {
  const [state, setState] = useState(getAdminMockState);
  useEffect(() => {
    const refresh = () => setState(getAdminMockState());
    window.addEventListener("dermarin-admin-change", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("dermarin-admin-change", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return state;
}
