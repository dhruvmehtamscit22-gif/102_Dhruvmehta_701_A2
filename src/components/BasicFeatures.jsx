import Student from "./Student";
import Card from "./Card";


function BasicFeatures() {
    const name = "Vatsal";
    const age = 21;

    const subjects = ["C#", "React", "NodeJS", "Python"];

    return (
        <div>
            <h2>Basic Features</h2>

            <p>Welcome to React!</p>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Age after 5 years: {age + 5}</p>

            {/* Conditional Rendering */}
            <p>
                {age >= 18 ? "You are eligible to vote." : "You are not eligible to vote."}
            </p>

            <h3>My Subjects</h3>

        <ul>
            {subjects.map((subject, index) => (
            <li key={index}>{subject}</li>
        ))}
        </ul>

        <Student />

        <Card>
        <p>This content is passed using children.</p>
        <p>Course: BSc IT</p>
        </Card>
        </div>
    );
}

export default BasicFeatures;