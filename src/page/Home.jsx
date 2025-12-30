
import { useState } from "react"
function Home () {
    const [count, setCount] = useState(0)
    return (
        <div>
            <h1>Welcome Home</h1>
            <button onClick={() => setCount(count + 1)}>Add </button>
        </div>
    )
}

export default Home;