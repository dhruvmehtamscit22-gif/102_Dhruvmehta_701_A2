import { useEffect, useState } from "react";

function Students() {
    const [students, setStudents] = useState([]);

    const [search, setSearch] = useState("");
    const [semester, setSemester] = useState("");
    const [div, setDiv] = useState("");
    const [gender, setGender] = useState("");

    useEffect(() => {
        fetch("/students.json")
            .then((response) => response.json())
            .then((data) => setStudents(data))
            .catch((error) => console.log(error));
    }, []);

    const filteredStudents = students.filter((student) => {
        return (
            student.firstname.toLowerCase().includes(search.toLowerCase()) &&
            (semester === "" || student.semester.toString() === semester) &&
            (div === "" || student.div === div) &&
            (gender === "" || student.gender === gender)
        );
    });

    return (
        <div>
            <h2>Student List</h2>

            <input
                type="text"
                placeholder="Search by firstname"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
            >
                <option value="">All Semesters</option>
                <option value="2">Semester 2</option>
                <option value="3">Semester 3</option>
                <option value="4">Semester 4</option>
            </select>

            <select
                value={div}
                onChange={(e) => setDiv(e.target.value)}
            >
                <option value="">All Divisions</option>
                <option value="A">Division A</option>
                <option value="B">Division B</option>
                <option value="C">Division C</option>
            </select>

            <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
            >
                <option value="">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Firstname</th>
                        <th>Semester</th>
                        <th>Division</th>
                        <th>Gender</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredStudents.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.firstname}</td>
                            <td>{student.semester}</td>
                            <td>{student.div}</td>
                            <td>{student.gender}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Students;