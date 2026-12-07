'use client'
import { useState, useEffect } from 'react';
import { UserCards } from '../_views/FetchApiUsers/_comps/UserCards';


interface User extends UserCards {
    id: number;

}

export const useFetchUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/users');
                const data = await res.json();
                setUsers(data);
                console.log(data)
            } catch (error) {
                console.error("Failed to fetch", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    return { users, loading };
};