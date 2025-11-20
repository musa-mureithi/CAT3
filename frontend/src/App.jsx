import { useRegistrationForm } from "./hooks/useRegistrationForm";
import { useUsersTable } from "./hooks/useUsersTable";
import { useResetUsers } from "./hooks/useResetUsers";
import "./App.css";

const App = () => {
  const {
    formData,
    handleChange,
    handleSubmit: submitForm,
    loading: formLoading,
    error: formError,
    success,
  } = useRegistrationForm();

  const { users, setUsers, loading: tableLoading, error: tableError } = useUsersTable();
  const { resetUsers, loading: resetLoading, error: resetError } = useResetUsers();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newUser = await submitForm(e);
    if (newUser) setUsers((prev) => [...prev, newUser]);
  };

  const handleReset = async () => {
    const ok = await resetUsers();
    if (ok) setUsers([]); // immediately clear table
  };

  return (
    <div className="app-container">
      <div className="form-container">
        <h2>Registration Form</h2>
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input name="name" value={formData.name} onChange={handleChange} />

          <label>Mobile</label>
          <input name="mobile" value={formData.mobile} onChange={handleChange} />

          <label>Gender</label>
          <div>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />{" "}
            Male
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />{" "}
            Female
          </div>

          <label>DOB</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} />

          <label>Address</label>
          <textarea name="address" value={formData.address} onChange={handleChange} />

          {/* wrapper div for styling the form submit button */}
          <div className="form-button">
            <button type="submit" disabled={formLoading}>
              {formLoading ? "Saving..." : "Register"}
            </button>
          </div>
        </form>

        {formError && <p style={{ color: "red" }}>{formError}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
      </div>

      <div className="table-container">
        <h2>Registered Users</h2>

        {/* wrapper div for styling reset button */}
        <div className="reset-button">
          <button
            onClick={handleReset}
            disabled={resetLoading}
          >
            {resetLoading ? "Resetting..." : "Reset All"}
          </button>
        </div>
        {resetError && <p style={{ color: "red" }}>{resetError}</p>}

        {tableLoading && <p>Loading users...</p>}
        {tableError && <p style={{ color: "red" }}>{tableError}</p>}

        {!tableLoading && (
          <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>Address</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.mobile}</td>
                    <td>{u.gender}</td>
                    <td>{u.dob}</td>
                    <td>{u.address}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default App;
