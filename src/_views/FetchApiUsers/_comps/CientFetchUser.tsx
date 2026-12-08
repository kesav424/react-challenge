"use client"
import { useFetchUsers } from '@/src/_hooks/fetchUser';
import UserCards from './UserCards';


const CientFetchUser = () => {
    const { users, loading, error } = useFetchUsers();

    if (loading) return <div>Loading users...</div>;
    if (error) return <div>{error}</div>
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {users.map((user) => (
                // We use the ID as a key and spread the user object into props
                <UserCards key={user.id} {...user} />
            ))}
        </div>
    )
}

export default CientFetchUser