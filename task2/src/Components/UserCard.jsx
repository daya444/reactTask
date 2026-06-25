export const UserCard = ({ name, city, age, mobile, address }) => {
  return (
    <div className="card">
      <h2>{name}</h2>

      <div className="info">
        <p><strong>City:</strong> {city}</p>
        <p><strong>Age:</strong> {age}</p>
        <p><strong>Mobile:</strong> {mobile}</p>
        <p><strong>Address:</strong> {address}</p>
      </div>
    </div>
  );
};

