import { useState } from "react";

function ManualValidation() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });

        validateField(name, value);
    };

    const validateField = (name, value) => {
        let message = "";

        if (name === "name" && value.trim() === "") {
            message = "Name is required";
        }

        if (name === "email" && !value.includes("@")) {
            message = "Enter a valid email";
        }

        if (name === "password" && value.length < 6) {
            message = "Password must be at least 6 characters";
        }

        setErrors((prev) => ({
            ...prev,
            [name]: message
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            form.name &&
            form.email.includes("@") &&
            form.password.length >= 6
        ) {
            alert("Form submitted successfully!");
        } else {
            alert("Please correct the errors.");
        }
    };

    return (
        <div>
            <h2>Manual Form Validation</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter name"
                        value={form.name}
                        onChange={handleChange}
                    />
                    <p>{errors.name}</p>
                </div>

                <div>
                    <input
                        type="text"
                        name="email"
                        placeholder="Enter email"
                        value={form.email}
                        onChange={handleChange}
                    />
                    <p>{errors.email}</p>
                </div>

                <div>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={form.password}
                        onChange={handleChange}
                    />
                    <p>{errors.password}</p>
                </div>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default ManualValidation;