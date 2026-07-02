import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import { saveToken } from "../utils/token";

export default function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        email: "",

        password: ""

    });

    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {

        setForm({

            ...form,

            [event.target.name]: event.target.value

        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            setLoading(true);

            const response = await login(form);

            saveToken(response.accessToken);

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            alert(error.response?.data?.message || "Login Failed");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div>

            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <input

                    name="email"

                    value={form.email}

                    onChange={handleChange}

                    placeholder="Email"

                />

                <br />

                <br />

                <input

                    type="password"

                    name="password"

                    value={form.password}

                    onChange={handleChange}

                    placeholder="Password"

                />

                <br />

                <br />

                <button disabled={loading}>

                    {

                        loading

                            ? "Logging..."

                            : "Login"

                    }

                </button>

            </form>

        </div>

    );

}