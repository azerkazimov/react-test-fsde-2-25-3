import { useEffect, useState } from "react";

export interface UserProps {
    id: number;
    name: string;
    username: string;
    email: string;
    // ..... your code here
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        }
        // ..... your code here
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    }
}

export default function Users() {
    // ...your state here const [] = useState<UserProps[]>([]);
    const [users, setUsers] = useState<UserProps[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    // ... fetch users here (use useEffect(()=>{}, []))
    // ... your code here

    useEffect(() => {
        try {
            const fetchUsers = async () => {
                setLoading(true)
                const response = await fetch("https://jsonplaceholder.typicode.com/users")
                const data = await response.json()
                setUsers(data)
                setLoading(false)
                if (!response.ok) {
                    throw new Error("Failed to fetch users")
                    setError(error)
                }
            }
            fetchUsers()
        } catch (error) {
            console.log(error)
        }
    }, [])

    if (!users) {
        return <div>Not Found Users...</div>
    }

    if (loading) return <div>Loading...</div>

    if (error) return <div>Error: {error}</div>


    return (
        <div>
            <h1>Users</h1>
            {
                users.map((post: UserProps) => (
                    <div key={post.id}>
                        <h1>{post.name}</h1>
                        <p>Email: {post.email}</p>
                        <p>Street: {post.address.street}</p>
                        <p>Suite: {post.address.suite}</p>
                        <p>City: {post.address.city}</p>
                        <p>Zipcode: {post.address.zipcode}</p>
                        <p>Lat: {post.address.geo.lat}</p>
                        <p>Lng: {post.address.geo.lng}</p>
                        <p>Phone: {post.phone}</p>
                        <p>Website: {post.website}</p>
                        <p>Company name: {post.company.name}</p>
                        <p>Catch phrase: {post.company.catchPhrase}</p>
                        <p>Bs: {post.company.bs}</p>
                    </div>
                ))
            }
        </div>
    )
}