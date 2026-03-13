import { useEffect, useState } from "react";

type Method = "GET" | "POST" | "PUT" | "DELETE";

export const useFetch = (location: string, method: Method, body?: any) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}${location}`, {
                    method,
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: body ? JSON.stringify(body) : undefined
                });
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError("Failed to fetch data");
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    return { data, loading, error };
}

export const useLazyFetch = () => {
    const fetchData = async (location: string, method: Method, body?: any) => {
        let data = null;
        let error = null;

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}${location}`, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: body ? JSON.stringify(body) : undefined
            });
            const result = await response.json();
            data = result;
        } catch (err) {
            error = new Error("Failed to fetch data");
        }

        return { data, error };
    }

    return { fetchData };
}
