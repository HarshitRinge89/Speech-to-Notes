import {Link,useNavigate} from "react-router-dom";
import './login.css';
function login(){
    const navigate =useNavigate();
    const handleLogin=(e)=>{
        e.preventDefault();
        navigate("/")
    };
    return(
        <div className="auth-container">
            <h2>Welcome back</h2>
            <form onSubmit={handleLogin}>
                <input className="input-group" type="email"
                placeholder="Email address"
                required
                />
                <input className="input-group"type="password"
                placeholder="Password"
                required
                />
                <button className="btn" type="submit">
                    Login
                </button>
            </form>
            <p> Don't have an account?
                <Link to="/signup">Sign Up</Link>
            </p>
        </div>
    );
}
export default login;