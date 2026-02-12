const bcrypt = require("bcrypt");

bcrypt.hash("admin123", 10).then(hash => {
  console.log(hash);
});






import React, { useEffect, useState } from "react";
import {
  Box, Typography, Button, TextField, Table,
  TableHead, TableBody, TableRow, TableCell,
  Avatar, Chip
} from "@mui/material";
import {
  Edit, Delete, Group, CheckCircle,
  AdminPanelSettings, People
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const roleColors = {
  admin: "#EDE9FE",
  manager: "#DDEAFE",
  member: "#D1FAE5",
};

const statusColors = {
  Active: "#D1FAE5",
  Inactive: "#FEE2E2",
};

export default function UserManagement() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );
  if (!confirmDelete) return;

  try {
    await axios.delete(`http://localhost:5000/users/${id}`);
    fetchUsers(); // refresh table
  } catch (err) {
    alert(err.response?.data?.message || "Failed to delete user");
  }
};


  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between" }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, color: "#000" }}>
            User Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage system users and their roles
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<People />}
          sx={{
            backgroundColor: "#2563EB",
            "&:hover": { backgroundColor: "#1D4ED8" },
          }}
          onClick={() => navigate("/register")}
        >
          Add New User
        </Button>
      </Box>

      {/* Stats */}
      <Box sx={{ display: "flex", gap: 2, mb: 4, flexWrap: "wrap" }}>
        <StatCard
          icon={<Group sx={{ color: "#2563EB" }} />}
          label="Total Users"
          value={users.length}
          bg="#DDEAFE"
        />
        <StatCard
          icon={<CheckCircle sx={{ color: "#16A34A" }} />}
          label="Active Users"
          value={users.filter(u => u.status === "Active").length}

          bg="#D1FAE5"
        />
        <StatCard
          icon={<AdminPanelSettings sx={{ color: "#8B5CF6" }} />}
          label="Admins"
          value={users.filter(u => u.role === "admin").length}
          bg="#EDE9FE"
        />
        <StatCard
          icon={<People sx={{ color: "#F59E0B" }} />}
          label="Project Managers"
          value={users.filter(u => u.role === "manager").length}
          bg="#FFEDD5"
        />
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Search users by name or email..."
        size="small"
        sx={{ mb: 2, bgcolor: "#fff" }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <Table sx={{ bgcolor: "#fff", borderRadius: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Join Date</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>

      <TableBody>
  {filteredUsers.map((user) => (
    <TableRow key={user.id}>
      <TableCell sx={{ display: "flex", gap: 2 }}>
        <Avatar sx={{ bgcolor: "#2563EB" }}>
          {user.name[0]}
        </Avatar>
        {user.name}
      </TableCell>

      <TableCell>{user.email}</TableCell>

      <TableCell>
        <Chip
          label={user.role}
          size="small"
          sx={{ bgcolor: roleColors[user.role] }}
        />
      </TableCell>

      <TableCell>
        <Chip
          label={user.status}   {/* ✅ FIX */}
          size="small"
          sx={{ bgcolor: statusColors[user.status] }}
        />
      </TableCell>

     <TableCell>
  {user.join_date
    ? new Date(user.join_date).toLocaleDateString("en-IN")
    : "—"}
</TableCell>



      <TableCell align="center">
        <Button size="small">
          <Edit sx={{ color: "#2563EB" }} />
        </Button>
        <Button size="small">
          <Delete sx={{ color: "#EF4444" }} />
        </Button>
      </TableCell>
    </TableRow>
  ))}
</TableBody>

      </Table>
    </Box>
  );
}

/* Small stat card component */
const StatCard = ({ icon, label, value, bg }) => (
  <Box sx={{ flex: 1, minWidth: 150, p: 2, bgcolor: bg, borderRadius: 2, display: "flex", gap: 1 }}>
    {icon}
    <Box>
      <Typography variant="caption" sx={{ color: "#000" }}>{label}</Typography>
      <Typography variant="h6" sx={{ color: "#000" }}>{value}</Typography>
    </Box>
  </Box>
);


 {new Date(user.join_date).toLocaleDateString()}