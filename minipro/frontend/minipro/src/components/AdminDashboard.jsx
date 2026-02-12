import React from "react";
import { Box, Typography, Card, CardContent, Button, Divider, LinearProgress } from "@mui/material";
import { People, Folder, BarChart } from "@mui/icons-material";

export default function AdminDashboard() {
  return (
    <Box sx={{ p: 4, backgroundColor: "#F9FAFB" }}>
      
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, color: "#000" }}>
          Admin Dashboard
        </Typography>
        <Typography variant="body2" sx={{ color: "#000" }}>
          Welcome back! Here's an overview of your system.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 4 }}>
        <Card sx={{ flex: 1, minWidth: 150, p: 2 }}>
          <CardContent>
            <People sx={{ color: "#2563EB" }} />
            <Typography variant="h6" sx={{ color: "#000", mt: 1 }}>48</Typography>
            <Typography variant="body2" sx={{ color: "#000" }}>Total Users</Typography>
            <Typography variant="caption" sx={{ color: "#16A34A" }}>+12%</Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1, minWidth: 150, p: 2 }}>
          <CardContent>
            <Folder sx={{ color: "#16A34A" }} />
            <Typography variant="h6" sx={{ color: "#000", mt: 1 }}>12</Typography>
            <Typography variant="body2" sx={{ color: "#000" }}>Active Projects</Typography>
            <Typography variant="caption" sx={{ color: "#16A34A" }}>+3</Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1, minWidth: 150, p: 2 }}>
          <CardContent>
            <BarChart sx={{ color: "#8B5CF6" }} />
            <Typography variant="h6" sx={{ color: "#000", mt: 1 }}>₹2.4M</Typography>
            <Typography variant="body2" sx={{ color: "#000" }}>Total Budget</Typography>
            <Typography variant="caption" sx={{ color: "#16A34A" }}>+8%</Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1, minWidth: 150, p: 2 }}>
          <CardContent>
            <BarChart sx={{ color: "#F59E0B" }} />
            <Typography variant="h6" sx={{ color: "#000", mt: 1 }}>87%</Typography>
            <Typography variant="body2" sx={{ color: "#000" }}>Completion Rate</Typography>
            <Typography variant="caption" sx={{ color: "#16A34A" }}>+5%</Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Quick Actions & Recent Activity */}
      <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", mb: 4 }}>
        {/* Quick Actions */}
        <Card sx={{ flex: 1, minWidth: 250, p: 2 }}>
          <Typography variant="h6" sx={{ color: "#000", mb: 2 }}>Quick Actions</Typography>
          <Button fullWidth sx={{ mb: 1, backgroundColor: "#2563EB", color: "#fff", "&:hover": { backgroundColor: "#1D4ED8" } }}>Manage Users</Button>
          <Button fullWidth sx={{ mb: 1, backgroundColor: "#16A34A", color: "#fff", "&:hover": { backgroundColor: "#15803D" } }}>View Projects</Button>
          <Button fullWidth sx={{ mb: 1, backgroundColor: "#8B5CF6", color: "#fff", "&:hover": { backgroundColor: "#7C3AED" } }}>Analytics</Button>
        </Card>

        {/* Recent Activity */}
        <Card sx={{ flex: 1, minWidth: 300, p: 2 }}>
          <Typography variant="h6" sx={{ color: "#000", mb: 2 }}>Recent Activity</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography variant="body2" sx={{ color: "#000" }}>• New user registered - John Doe <Typography component="span" sx={{ float: "right", color: "gray" }}>5 min ago</Typography></Typography>
            <Typography variant="body2" sx={{ color: "#000" }}>• Project budget updated - Website Redesign <Typography component="span" sx={{ float: "right", color: "gray" }}>1 hour ago</Typography></Typography>
            <Typography variant="body2" sx={{ color: "#000" }}>• Task completed - Database Migration <Typography component="span" sx={{ float: "right", color: "gray" }}>2 hours ago</Typography></Typography>
            <Typography variant="body2" sx={{ color: "#000" }}>• New project created - Mobile App <Typography component="span" sx={{ float: "right", color: "gray" }}>3 hours ago</Typography></Typography>
          </Box>
        </Card>
      </Box>

      {/* System Alerts & Active Resources */}
      <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
        {/* System Alerts */}
        <Card sx={{ flex: 1, minWidth: 250, p: 2, border: "1px solid #FCA5A5" }}>
          <Typography variant="h6" sx={{ color: "#000", mb: 1 }}>System Alerts</Typography>
          <Typography variant="body2" sx={{ color: "#B91C1C" }}>Budget Exceeded: Project "E-Commerce Platform" exceeded budget by 15%</Typography>
          <Divider sx={{ my: 1 }} />
          <Typography variant="body2" sx={{ color: "#92400E" }}>Deadline Approaching: 3 projects due in the next 7 days</Typography>
        </Card>

        {/* Active Resources */}
        <Card sx={{ flex: 1, minWidth: 300, p: 2 }}>
          <Typography variant="h6" sx={{ color: "#000", mb: 2 }}>Active Resources</Typography>
          <Typography variant="body2" sx={{ color: "#000" }}>Team Members Active</Typography>
          <LinearProgress variant="determinate" value={(42/48)*100} sx={{ mb: 2, height: 10, borderRadius: 2 }} />
          <Typography variant="body2" sx={{ color: "#000" }}>Resources Allocated</Typography>
          <LinearProgress variant="determinate" value={78} sx={{ mb: 2, height: 10, borderRadius: 2, bgcolor: "#E5E7EB", "& .MuiLinearProgress-bar": { backgroundColor: "#2563EB" } }} />
        </Card>
      </Box>

    </Box>
  );
}
