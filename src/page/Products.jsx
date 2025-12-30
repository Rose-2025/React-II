import { useEffect, useState } from 'react'; 

function Products() {
    const [users, setUsers] = useState([]); 

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => setUsers(data));
    }, []); 

    
    return (
        <div>
            <h2>Products</h2>
            {users.map(user => (
                <p key={user.id}>{user.title}</p>
            ))}
        </div>
    );
}

export default Products;