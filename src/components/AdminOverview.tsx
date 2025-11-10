import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Users, MapPin, Calendar, TrendingUp, Loader2 } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { statsAPI, tripAPI, bookingAPI } from "../lib/api";
import { toast } from "sonner";

const tripGrowthData = [
  { month: "Jan", trips: 45 },
  { month: "Feb", trips: 52 },
  { month: "Mar", trips: 61 },
  { month: "Apr", trips: 70 },
  { month: "May", trips: 85 },
  { month: "Jun", trips: 95 },
];

const destinationData = [
  { name: "Europe", value: 35 },
  { name: "Asia", value: 28 },
  { name: "Americas", value: 22 },
  { name: "Africa", value: 10 },
  { name: "Oceania", value: 5 },
];

const bookingStatusData = [
  { status: "Confirmed", count: 156 },
  { status: "Pending", count: 89 },
  { status: "Completed", count: 234 },
  { status: "Cancelled", count: 23 },
];

const COLORS = ['#030213', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

export function AdminOverview() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTrips: 0,
    totalBookings: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await statsAPI.getStats();
      setStats(data);
    } catch (error: any) {
      toast.error("Failed to load statistics");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const statsData = [
    { name: "Total Users", value: stats.totalUsers.toLocaleString(), change: "+12%", icon: Users },
    { name: "Active Trips", value: stats.totalTrips.toLocaleString(), change: "+8%", icon: MapPin },
    { name: "Bookings", value: stats.totalBookings.toLocaleString(), change: "+23%", icon: Calendar },
    { name: "Revenue", value: `$${stats.totalRevenue.toLocaleString()}`, change: "+15%", icon: TrendingUp },
  ];

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1>Dashboard Overview</h1>
        <p className="text-muted-foreground">Track your business performance and key metrics</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardDescription>{stat.name}</CardDescription>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Trip Growth</CardTitle>
            <CardDescription>Monthly trip generation trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={tripGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="trips" stroke="hsl(var(--primary))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Booking Status</CardTitle>
            <CardDescription>Current booking distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bookingStatusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Popular Destinations</CardTitle>
          <CardDescription>Trip distribution by region</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={destinationData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {destinationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
