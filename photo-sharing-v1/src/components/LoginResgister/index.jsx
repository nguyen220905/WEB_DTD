import React, { useState } from "react";
import { Typography, TextField, Button, Alert } from "@mui/material";

import "./styles.css";

function LoginRegister({ onLogin }) {
    // State cho Login
    const [loginName, setLoginName] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [loginError, setLoginError] = useState("");

    // State cho Register
    const [regLoginName, setRegLoginName] = useState("");
    const [regPassword, setRegPassword] = useState("");
    const [regConfirmPassword, setRegConfirmPassword] = useState("");
    const [regFirstName, setRegFirstName] = useState("");
    const [regLastName, setRegLastName] = useState("");
    const [regLocation, setRegLocation] = useState("");
    const [regDescription, setRegDescription] = useState("");
    const [regOccupation, setRegOccupation] = useState("");
    const [registerError, setRegisterError] = useState("");
    const [registerSuccess, setRegisterSuccess] = useState("");

    // Xử lý Login
    const handleLogin = async () => {
        try {
            setLoginError("");
            const response = await fetch("http://localhost:8081/api/admin/login", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    login_name: loginName,
                    password: loginPassword,
                }),
            });

            if (!response.ok) {
                const error = await response.json();
                setLoginError(error.error || "Login failed");
                return;
            }

            const user = await response.json();
            onLogin(user);
        } catch (err) {
            setLoginError("Login failed");
        }
    };

    // Xử lý Register
    const handleRegister = async () => {
        try {
            setRegisterError("");
            setRegisterSuccess("");

            // Kiểm tra password khớp nhau
            if (regPassword !== regConfirmPassword) {
                setRegisterError("Passwords do not match");
                return;
            }

            if (!regLoginName || !regPassword || !regFirstName || !regLastName) {
                setRegisterError("Please fill in all required fields");
                return;
            }

            const response = await fetch("http://localhost:8081/api/user", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    login_name: regLoginName,
                    password: regPassword,
                    first_name: regFirstName,
                    last_name: regLastName,
                    location: regLocation,
                    description: regDescription,
                    occupation: regOccupation,
                }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                setRegisterError(errorText);
                return;
            }

            // Thành công → xóa form
            setRegisterSuccess("Registration successful! You can now login.");
            setRegLoginName("");
            setRegPassword("");
            setRegConfirmPassword("");
            setRegFirstName("");
            setRegLastName("");
            setRegLocation("");
            setRegDescription("");
            setRegOccupation("");
        } catch (err) {
            setRegisterError("Registration failed");
        }
    };

    return (
        <div className="login-register-container">
            {/* PHẦN LOGIN */}
            <div className="login-section">
                <Typography variant="h5" gutterBottom>Login</Typography>

                {loginError && <Alert severity="error" sx={{ mb: 2 }}>{loginError}</Alert>}

                <TextField
                    label="Login Name"
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    fullWidth
                    margin="normal"
                />
                <TextField
                    label="Password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    fullWidth
                    margin="normal"
                />
                <Button variant="contained" onClick={handleLogin} fullWidth sx={{ mt: 2 }}>
                    Login
                </Button>
            </div>

            {/* PHẦN REGISTER */}
            <div className="register-section">
                <Typography variant="h5" gutterBottom>Register</Typography>

                {registerError && <Alert severity="error" sx={{ mb: 2 }}>{registerError}</Alert>}
                {registerSuccess && <Alert severity="success" sx={{ mb: 2 }}>{registerSuccess}</Alert>}

                <TextField
                    label="Login Name *"
                    value={regLoginName}
                    onChange={(e) => setRegLoginName(e.target.value)}
                    fullWidth margin="dense"
                />
                <TextField
                    label="Password *"
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    fullWidth margin="dense"
                />
                <TextField
                    label="Confirm Password *"
                    type="password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    fullWidth margin="dense"
                />
                <TextField
                    label="First Name *"
                    value={regFirstName}
                    onChange={(e) => setRegFirstName(e.target.value)}
                    fullWidth margin="dense"
                />
                <TextField
                    label="Last Name *"
                    value={regLastName}
                    onChange={(e) => setRegLastName(e.target.value)}
                    fullWidth margin="dense"
                />
                <TextField
                    label="Location"
                    value={regLocation}
                    onChange={(e) => setRegLocation(e.target.value)}
                    fullWidth margin="dense"
                />
                <TextField
                    label="Description"
                    value={regDescription}
                    onChange={(e) => setRegDescription(e.target.value)}
                    fullWidth margin="dense"
                />
                <TextField
                    label="Occupation"
                    value={regOccupation}
                    onChange={(e) => setRegOccupation(e.target.value)}
                    fullWidth margin="dense"
                />
                <Button variant="contained" onClick={handleRegister} fullWidth sx={{ mt: 2 }}>
                    Register Me
                </Button>
            </div>
        </div>
    );
}

export default LoginRegister;
