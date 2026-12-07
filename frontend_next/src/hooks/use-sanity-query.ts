"use client";

import { useEffect, useState } from "react";
import { client } from "@/lib/sanity";

type State<T> = { data: T | null; loading: boolean; error: Error | null };

/**
 * Fetch a GROQ query once on mount. Ignores late responses after unmount
 * and exposes loading/error so sections can render skeletons instead of nothing.
 */
export function useSanityQuery<T>(query: string): State<T> {
  const [state, setState] = useState<State<T>>({ data: null, loading: true, error: null });

  useEffect(() => {
    let active = true;
    client
      .fetch<T>(query)
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error: Error) => {
        if (!active) return;
        console.error(`Sanity query failed: ${query}`, error);
        setState({ data: null, loading: false, error });
      });
    return () => {
      active = false;
    };
  }, [query]);

  return state;
}
