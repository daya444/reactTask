import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    applicantName: "",
    age: "",
    email: "",
    mobile: "",
    petType: "",
    petName: "",
    houseType: "",
    experience: "",
    workingHours: "",
    emergencyContact: "",
    address: "",
    reason: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (formData.applicantName.trim().length < 3)
      newErrors.applicantName = "Enter a valid name";

    if (formData.age < 18)
      newErrors.age = "Age must be 18 or above";

    if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";

    if (!/^\d{10}$/.test(formData.mobile))
      newErrors.mobile = "Enter a valid 10-digit number";

    if (!formData.petType)
      newErrors.petType = "Select a pet type";

    if (formData.petName.trim().length < 2)
      newErrors.petName = "Pet name must be at least 2 characters";

    if (!formData.houseType)
      newErrors.houseType = "House type is required";

    if (formData.experience.trim().length < 5)
      newErrors.experience = "Please share your experience";

    if (formData.workingHours === "")
      newErrors.workingHours = "Enter working hours";

    if (!/^\d{10}$/.test(formData.emergencyContact))
      newErrors.emergencyContact = "Invalid emergency contact";

    if (formData.address.trim().length < 10)
      newErrors.address = "Address must be at least 10 characters";

    if (formData.reason.trim().length < 15)
      newErrors.reason = "Please provide a detailed reason";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = (e) => {
  e.preventDefault();

  if (validate()) {
    alert("🐾 Pet Adoption Application Submitted Successfully!");

    setSuccess("Pet Adoption Application Submitted Successfully!");
    setErrors({});

    setFormData({
      applicantName: "",
      age: "",
      email: "",
      mobile: "",
      petType: "",
      petName: "",
      houseType: "",
      experience: "",
      workingHours: "",
      emergencyContact: "",
      address: "",
      reason: "",
    });
  } else {
    setSuccess("");
  }
};

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h1>🐾 Pet Adoption Form</h1>

        {success && <p className="success">{success}</p>}

        <div className="grid">
          <div>
            <input
              type="text"
              name="applicantName"
              placeholder="Applicant Name"
              value={formData.applicantName}
              onChange={handleChange}
            />
            <small>{errors.applicantName}</small>
          </div>

          <div>
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
            />
            <small>{errors.age}</small>
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            <small>{errors.email}</small>
          </div>

          <div>
            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
            />
            <small>{errors.mobile}</small>
          </div>

          <div>
            <select
              name="petType"
              value={formData.petType}
              onChange={handleChange}
            >
              <option value="">Select Pet Type</option>
              <option>Dog</option>
              <option>Cat</option>
              <option>Rabbit</option>
              <option>Bird</option>
            </select>
            <small>{errors.petType}</small>
          </div>

          <div>
            <input
              type="text"
              name="petName"
              placeholder="Preferred Pet Name"
              value={formData.petName}
              onChange={handleChange}
            />
            <small>{errors.petName}</small>
          </div>

          <div>
            <input
              type="text"
              name="houseType"
              placeholder="House Type"
              value={formData.houseType}
              onChange={handleChange}
            />
            <small>{errors.houseType}</small>
          </div>

          <div>
            <input
              type="number"
              name="workingHours"
              placeholder="Working Hours Per Day"
              value={formData.workingHours}
              onChange={handleChange}
            />
            <small>{errors.workingHours}</small>
          </div>

          <div>
            <input
              type="text"
              name="emergencyContact"
              placeholder="Emergency Contact"
              value={formData.emergencyContact}
              onChange={handleChange}
            />
            <small>{errors.emergencyContact}</small>
          </div>

          <div>
            <input
              type="text"
              name="experience"
              placeholder="Pet Care Experience"
              value={formData.experience}
              onChange={handleChange}
            />
            <small>{errors.experience}</small>
          </div>
        </div>

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />
        <small>{errors.address}</small>

        <textarea
          name="reason"
          placeholder="Why do you want to adopt a pet?"
          value={formData.reason}
          onChange={handleChange}
        />
        <small>{errors.reason}</small>

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}

export default App;