import { Link, useNavigate } from "react-router-dom";
import './login.css';
function signup(){
    const navigate = useNavigate();
    const handleSignup =(e)=>{
        e.preventDefault();
            navigate("/login");
    };
    return(
        <div className="auth-container">
            <h2>Create account</h2>
            <form onSubmit={handleSignup}>
                <input className="input-group"
                type="text"
                placeholder="Full Name"
                required
                />

                <input
                className="input-group"
                type="email"
                placeholder="Email Address"
                required
                />

                <input
                className="input-group"
                type="password"
                placeholder="Create Password"
                required
                />
                <button className="btn" type="submit">
                    Sign Up
                </button>
            </form>
            <p>Alrrady have an Account?
                <Link to="/login">Login</Link>
            </p>
        </div>
    );
}
export default signup;