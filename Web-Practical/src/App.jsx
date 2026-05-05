import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(result => setData(result));
  }, []);

  return (
    <div>
      <h2>Users</h2>

      {data.map(user => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Website: {user.website}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default App;