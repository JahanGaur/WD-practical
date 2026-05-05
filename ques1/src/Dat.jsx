import { useState, useEffect } from 'react';

function Dat() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos/1')
            .then(response => response.json())
            .then(json => setData(json));
    }, []);

    return (
        <div>
            <h1>Dat</h1>
            {data && <p>{data.title}</p>}
        </div>
    )
}

export default Dat;