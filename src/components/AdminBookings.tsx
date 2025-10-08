import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Search, Calendar, DollarSign } from "lucide-react";

const mockBookings = [
  { id: "BKG001", trip: "Paris, France", client: "John Smith", date: "Oct 15, 2025", amount: "$2,450", status: "confirmed" },
  { id: "BKG002", trip: "Tokyo, Japan", client: "Sarah Johnson", date: "Nov 5, 2025", amount: "$3,200", status: "pending" },
  { id: "BKG003", trip: "Barcelona, Spain", client: "Mike Brown", date: "Oct 1, 2025", amount: "$1,890", status: "completed" },
  { id: "BKG004", trip: "Bali, Indonesia", client: "Emily Davis", date: "Dec 10, 2025", amount: "$2,100", status: "confirmed" },
  { id: "BKG005", trip: "New York, USA", client: "David Wilson", date: "Sep 20, 2025", amount: "$1,650", status: "completed" },
  { id: "BKG006", trip: "Dubai, UAE", client: "Lisa Anderson", date: "Nov 15, 2025", amount: "$4,200", status: "confirmed" },
  { id: "BKG007", trip: "Rome, Italy", client: "Tom Harris", date: "Oct 8, 2025", amount: "$2,890", status: "pending" },
];

export function AdminBookings() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBookings = mockBookings.filter(booking =>
    booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.trip.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.client.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "default";
      case "completed": return "secondary";
      case "pending": return "outline";
      default: return "secondary";
    }
  };

  const totalRevenue = mockBookings
    .filter(b => b.status === "completed" || b.status === "confirmed")
    .reduce((sum, b) => sum + parseFloat(b.amount.replace(/[$,]/g, '')), 0);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1>Bookings Management</h1>
        <p className="text-muted-foreground">Track and manage all trip bookings</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>Total Bookings</CardDescription>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{mockBookings.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>Pending</CardDescription>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{mockBookings.filter(b => b.status === "pending").length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>Total Revenue</CardDescription>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${totalRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Bookings</CardTitle>
              <CardDescription>Comprehensive booking records</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search bookings..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead>
                  <TableHead>Trip</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-mono">{booking.id}</TableCell>
                    <TableCell>{booking.trip}</TableCell>
                    <TableCell>{booking.client}</TableCell>
                    <TableCell>{booking.date}</TableCell>
                    <TableCell>{booking.amount}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(booking.status)}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
