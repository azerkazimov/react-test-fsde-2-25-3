export interface UserProps {
    id: number;
    name: string;
    // ..... your code here
    address :{
        street: string;
        // ..... your code here
    }
}

export default function Users() {
    // ...your state here const [] = useState<UserProps[]>([]);


    // ... fetch users here (use useEffect(()=>{}, []))
    // ... your code here



    return (
        <div>
            <h1>Users</h1>
        </div>
    )
}