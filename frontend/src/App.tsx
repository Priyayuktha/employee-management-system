
function App() {
  const employees = [
    { id: 101, name: "Priya", department: "Software", salary: 30000 },
    { id: 102, name: "Rahul", department: "HR", salary: 25000 },
    { id: 103, name: "Ananya", department: "Finance", salary: 35000 },
    { id: 104, name: "Sneha", department: "Testing", salary: 28000 },
    { id: 105, name: "Kiran", department: "IT", salary: 32000 },
  ];

  return (
    <div>
      <h1>Employee Management System</h1>

      <h2>Employee List</h2>

      {employees.map((employee) => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>Department: {employee.department}</p>
          <p>Salary: ₹{employee.salary}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
