import { useNavigate } from "react-router-dom";
import { removeToken } from "../utils/token";

export default function Dashboard() {

    const navigate = useNavigate();

    const logout = () => {

        removeToken();

        navigate("/login");

    };

    return (

        <div
            style={{
                textAlign: "center",
                marginTop: "100px"
            }}
        >

            <h1>

                Welcome to E-Commerce

            </h1>

            <br />

            <button onClick={logout}>

                Logout

            </button>

        </div>

    );

}