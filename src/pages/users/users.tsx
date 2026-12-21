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


    // ... fetch users here (use useEffect(()=>{}, []))
    // ... your code here
    useEffect(() => {
        const fetchUsers = async () => {
            const response = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await response.json()
            setUsers(data)
        }
        fetchUsers()
    }, [])

    if (!users) {
        return <div>Not Found Users...</div>
    }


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