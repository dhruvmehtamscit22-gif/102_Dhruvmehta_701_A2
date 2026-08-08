import { useForm } from "react-hook-form";

function LibraryValidation() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const onSubmit = (data) => {
        alert("Form submitted successfully!");
        console.log(data);
    };

    return (
        <div>
            <h2>Third Party Form Validation</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div>
                    <input
                        type="text"
                        placeholder="Enter name"
                        {...register("name", {
                            required: "Name is required"
                        })}
                    />
                    <p>{errors.name?.message}</p>
                </div>

                <div>
                    <input
                        type="email"
                        placeholder="Enter email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^\S+@\S+\.\S+$/,
                                message: "Enter a valid email"
                            }
                        })}
                    />
                    <p>{errors.email?.message}</p>
                </div>

                <div>
                    <input
                        type="password"
                        placeholder="Enter password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters"
                            }
                        })}
                    />
                    <p>{errors.password?.message}</p>
                </div>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default LibraryValidation;