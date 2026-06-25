import { useSearchParams } from "react-router-dom";

const USERS = [
  { id: 1,  name: "Arjun Mehta",    email: "arjun@gmail.com",    city: "Mumbai",    role: "Frontend Dev" },
  { id: 2,  name: "Priya Nair",     email: "priya@gmail.com",    city: "Bangalore", role: "UI Designer" },
  { id: 3,  name: "Rahul Sharma",   email: "rahul@gmail.com",    city: "Delhi",     role: "Backend Dev" },
  { id: 4,  name: "Sneha Pillai",   email: "sneha@gmail.com",    city: "Chennai",   role: "QA Engineer" },
  { id: 5,  name: "Vikram Singh",   email: "vikram@gmail.com",   city: "Pune",      role: "DevOps" },
  { id: 6,  name: "Ananya Reddy",   email: "ananya@gmail.com",   city: "Hyderabad", role: "Designer" },
  { id: 7,  name: "Kiran Kumar",    email: "kiran@gmail.com",    city: "Kolkata",   role: "Frontend Dev" },
  { id: 8,  name: "Divya Menon",    email: "divya@gmail.com",    city: "Kochi",     role: "Data Analyst" },
  { id: 9,  name: "Rohan Joshi",    email: "rohan@gmail.com",    city: "Jaipur",    role: "Backend Dev" },
  { id: 10, name: "Meera Iyer",     email: "meera@gmail.com",    city: "Ahmedabad", role: "HR" },
  { id: 11, name: "Aditya Kapoor",  email: "aditya@gmail.com",   city: "Mumbai",    role: "Mobile Dev" },
  { id: 12, name: "Lakshmi Rao",    email: "lakshmi@gmail.com",  city: "Bangalore", role: "QA Engineer" },
  { id: 13, name: "Nikhil Bose",    email: "nikhil@gmail.com",   city: "Delhi",     role: "DevOps" },
  { id: 14, name: "Pooja Verma",    email: "pooja@gmail.com",    city: "Chennai",   role: "Frontend Dev" },
  { id: 15, name: "Suresh Pandey",  email: "suresh@gmail.com",   city: "Pune",      role: "Backend Dev" },
  { id: 16, name: "Geeta Krishnan", email: "geeta@gmail.com",    city: "Hyderabad", role: "UI Designer" },
  { id: 17, name: "Manish Tiwari",  email: "manish@gmail.com",   city: "Kolkata",   role: "Data Analyst" },
  { id: 18, name: "Swati Desai",    email: "swati@gmail.com",    city: "Jaipur",    role: "Manager" },
  { id: 19, name: "Ravi Shankar",   email: "ravi@gmail.com",     city: "Kochi",     role: "Mobile Dev" },
  { id: 20, name: "Deepa Nambiar",  email: "deepa@gmail.com",    city: "Ahmedabad", role: "HR" },
  { id: 21, name: "Kartik Agarwal", email: "kartik@gmail.com",   city: "Mumbai",    role: "Frontend Dev" },
  { id: 22, name: "Bhavna Chawla",  email: "bhavna@gmail.com",   city: "Delhi",     role: "QA Engineer" },
];

const PER_PAGE = 5;

export default function UsersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = parseInt(searchParams.get("page") || "1");
  const totalPages  = Math.ceil(USERS.length / PER_PAGE);

  const startIndex = (currentPage - 1) * PER_PAGE;
  const currentUsers = USERS.slice(startIndex, startIndex + PER_PAGE);

  function goToPage(page) {
    setSearchParams({ page: page });
  }

  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "0 auto" }}>

      <h2>User List</h2>
      <p>Page {currentPage} of {totalPages}</p>

      <table border="1" cellPadding="10" cellSpacing="0" width="100%">
        <thead style={{ backgroundColor: "#f0f0f0" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.city}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px", alignItems: "center" }}>
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => goToPage(page)}
            style={{
              fontWeight: page === currentPage ? "bold" : "normal",
              backgroundColor: page === currentPage ? "#007bff" : "#fff",
              color: page === currentPage ? "#fff" : "#000",
              border: "1px solid #ccc",
              padding: "5px 10px",
              cursor: "pointer",
              borderRadius: "4px",
            }}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

    </div>
  );
}