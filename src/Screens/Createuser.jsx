import { Button, Paper, TextField, Typography } from '@mui/material'
import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Createuser = () => {
    let [Adduser, setAdduser] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
    });
    console.log(Adduser);
    const navigate = useNavigate()

    const Adduserontable = () => {
        axios
            .post("http://localhost:3000/users", Adduser)
            .then(() => {
                alert("create USER Successfully");
                navigate("/");
            })
            .catch((err) => {
                console.log(err);
            });
    };


    return (
        <form>
            <Paper elevation={24} sx={{ margin: 10, padding: 3 }}>
                <Typography sx={{ marginBottom: 3 }} variant="h5">
                    Create User
                </Typography>

                <TextField
                    onChange={(e) => setAdduser({ ...Adduser, name: e.target.value })}
                    sx={{ marginBottom: 3 }}
                    label="Enter name"
                    fullWidth
                />
                <TextField
                    onChange={(e) => setAdduser({ ...Adduser, username: e.target.value })}
                    sx={{ marginBottom: 3 }}

                    label="Enter Username"
                    fullWidth
                />

                <TextField
                    onChange={(e) => setAdduser({ ...Adduser, email: e.target.value })}
                    sx={{ marginBottom: 3 }}

                    label="Enter Email"
                    fullWidth
                />

                <TextField
                    onChange={(e) => setAdduser({ ...Adduser, phone: e.target.value })}

                    sx={{ marginBottom: 3 }}
                    label="Enter Phone"
                    fullWidth
                />

                <Button onClick={Adduserontable} variant="contained">
                    Create User
                </Button>
            </Paper>
        </form>
    )
}

export default Createuser
