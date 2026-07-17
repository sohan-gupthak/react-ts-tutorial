import { useState, useEffect } from "react";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export function useFetch<T = unknown>(
  url: string,
  options?: RequestInit,
): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    setState({ data: null, loading: true, error: null });

    // Create an abort controller to cancel the request if needed
    const abortController = new AbortController();
    const { signal } = abortController;

    async function fetchData() {
      try {
        const response = await fetch(url, { ...options, signal });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const json = (await response.json()) as T;

        setState({ data: json, loading: false, error: null });
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setState({
          data: null,
          loading: false,
          error:
            err instanceof Error ? err : new Error("An unknown error occurred"),
        });
      }
    }

    fetchData();

    return () => {
      abortController.abort();
    };
  }, [url]);

  return state;
}

// Reference usage:
// const { data: posts, loading, error } = useFetch<Post[]>(
//     'https://typicode.com'
//   );
