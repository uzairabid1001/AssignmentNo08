import React, { useState, useEffect } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Checkbox, Paper, Button
} from '@mui/material';
import CreateIcon from '@mui/icons-material/Create';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function UsersTable() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then(((response) => {
        setUsers(response.data);
      }))
      .catch(err => console.error(err));
  }, []);

  const navigate = useNavigate()
  const deleteUser = (userId) => {
    axios
      .delete(`http://localhost:3000/users/${userId}`)
      .then(() => {
        alert("user delete successfully..");
        window.location.reload();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const deleteallUser = () => {
    axios.delete(`http://localhost:3000/users`)
      .then(() => {
        alert("user delete successfully..");
        window.location.reload();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <> <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 20px', backgroundColor: '#6060ad', color: 'white' }}>
      <div style={{ margin: '10px', fontSize: '30px' }}>Manage Employees</div>
      <div>
        <Button onClick={() => deleteallUser()} style={{ margin: '10px' }} color="error" variant="contained">Delete</Button>
        <Button onClick={() => navigate("/Createuser")} style={{ margin: '10px' }} color="success" variant="contained">Add New Employees</Button>
      </div>
    </div>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>

              </TableCell>
              <TableCell>Id</TableCell>

              <TableCell>Name</TableCell>
              <TableCell>UserName</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Action</TableCell>

            </TableRow>
          </TableHead>

          <TableBody>
            {users && users.map(user => (
              <TableRow key={user.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox />
                </TableCell>
                <TableCell>{user.id} </TableCell>

                <TableCell>{user.name} </TableCell>
                <TableCell>{user.username} </TableCell>

                <TableCell>{user.email}</TableCell>

                <TableCell>{user.phone}</TableCell>
                <TableCell><CreateIcon onClick={() => navigate(`/editUser/${user.id}`)} color='yellow'></CreateIcon>
                  <DeleteIcon onClick={() => deleteUser(user.id)} color='error'></DeleteIcon></TableCell>

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>

  );
}
