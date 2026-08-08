import { useEffect, useState } from "react";

function Employees() {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        fetch("/employees.json")
            .then((response) => response.json())
            .then((data) => setEmployees(data))
            .catch((error) => console.log(error));
    }, []);

    return (
        <div>
            <h2>Employee List</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.department}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Employees;