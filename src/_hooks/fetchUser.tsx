'use client'
import { useState, useEffect } from 'react';
import { UserCards } from '../_views/FetchApiUsers/_comps/UserCards';


export interface User extends UserCards {
    id: number;

}

export const useFetchUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const loadData = async () => {
            try {

                const res = await fetch('https://jsonplaceholder.typicode.com/users', {
                    signal: controller.signal
                });
                if (!res.ok) throw new Error(`user request failed ${res.status}`);
                const data = await res.json();
                setUsers(data);
            } catch (error: any) {
                if (error.name !== 'AbortError') {
                    console.error('Failed to fetch:', error);
                    setError(error.message || 'Something went wrong');
                }
            } finally {
                setLoading(false);
            }
        };
        loadData();
        () => {
            controller.abort();
        }
    }, []);

    return { users, loading, error };
};