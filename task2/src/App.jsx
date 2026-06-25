

import './App.css'
import { UserCard } from './Components/UserCard';

function App() {
 const users = [
    {
      name: "John Doe",
      city: "Chennai",
      age: 25,
      mobile: "9876543210",
      address: "Anna Nagar"
    },
    {
      name: "Priya",
      city: "Coimbatore",
      age: 23,
      mobile: "9123456780",
      address: "RS Puram"
    },
    {
      name: "Rahul",
      city: "Bangalore",
      age: 27,
      mobile: "9988776655",
      address: "MG Road"
    },
    {
      name: "Sneha",
      city: "Hyderabad",
      age: 24,
      mobile: "9871234567",
      address: "Madhapur"
    },
    {
      name: "Arun",
      city: "Madurai",
      age: 26,
      mobile: "9090909090",
      address: "KK Nagar"
    }
  ];

  return (
    <div className="container">
      <h1>User Details Using Props</h1>

      <div className="card-container">
        {users.map((user, index) => (
          <UserCard
            key={index}
            name={user.name}
            city={user.city}
            age={user.age}
            mobile={user.mobile}
            address={user.address}
          />
        ))}
      </div>
    </div>
  );
}

export default App
