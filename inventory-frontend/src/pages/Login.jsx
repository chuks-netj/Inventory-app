import { useState } from "react";


function Login() {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    return(
        <div>

            <h2>Login</h2>

            <form>
                <div>
                    <label>Email</label>

                    <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <br/>
visual
                <div>
                    <label>Password</label>

                    <input type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    r/>
                </div>

                <br/>

                <button type="submit">
                    Login
                </button>
            </form>
            <p>{email}</p>

            <p>{password}</p>
        </div>
    );
}

export default Login;