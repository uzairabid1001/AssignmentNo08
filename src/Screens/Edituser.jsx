import { Button, Paper, TextField, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Edituser = () => {
    const { id } = useParams()
    const [EditUserData, setEditUserData] = useState({});
    const navigate = useNavigate()
    console.log(id);

    useEffect(() => {
        axios
            .get(`http://localhost:3000/users/${id}`)
            .then((response) => {
                setEditUserData(response.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    const addsingleuser = () => {
        axios
            .put(`http://localhost:3000/users/${id}`, EditUserData)
            .then(() => {
                alert("edit user successfully...");
                navigate("/");
            })
            .catch((err) => {
                console.log(err);
            });

    }

    return (
        <form>
            <Paper elevation={24} sx={{ margin: 10, padding: 3 }}>
                <Typography sx={{ marginBottom: 3 }} variant="h5">
                    Edit User
                </Typography>

                <TextField
                    onChange={(e) => setEditUserData({ ...EditUserData, name:e.target.value })}
                    value={EditUserData.name}
         

                    sx={{ marginBottom: 3 }}
                    label="Enter name"
                    fullWidth
                />
                <TextField
                    onChange={(e) => setEditUserData({ ...EditUserData, username: e.target.value })}
                    value={EditUserData.username}
                    sx={{ marginBottom: 3 }}
                    label="Enter Username"
                    fullWidth
                />

                <TextField
                    onChange={(e) => setEditUserData({ ...EditUserData, email: e.target.value })}
                    value={EditUserData.email}

                    sx={{ marginBottom: 3 }}
                    label="Enter Email"
                    fullWidth
                />

                <TextField
                    onChange={(e) => setEditUserData({ ...EditUserData, phone: e.target.value })}

                    value={EditUserData.phone}
                    sx={{ marginBottom: 3 }}
                    label="Enter Phone"
                    fullWidth
                />

                <Button onClick={addsingleuser} variant="contained">

                    Edit User
                </Button>
            </Paper>
        </form>
    )
}

export default Edituser
