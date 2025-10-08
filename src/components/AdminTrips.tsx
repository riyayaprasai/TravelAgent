import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Search, Eye, Edit, Trash2 } from "lucide-react";

const mockTrips = [
  { id: "TRP001", destination: "Paris, France", client: "John Smith", dates: "Oct 15-22, 2025", status: "active", bookings: 3 },
  { id: "TRP002", destination: "Tokyo, Japan", client: "Sarah Johnson", dates: "Nov 5-12, 2025", status: "active", bookings: 2 },
  { id: "TRP003", destination: "Barcelona, Spain", client: "Mike Brown", dates: "Oct 1-8, 2025", status: "completed", bookings: 4 },
  { id: "TRP004", destination: "Bali, Indonesia", client: "Emily Davis", dates: "Dec 10-20, 2025", status: "pending", bookings: 1 },
  { id: "TRP005", destination: "New York, USA", client: "David Wilson", dates: "Sep 20-25, 2025", status: "completed", bookings: 2 },
  { id: "TRP006", destination: "Dubai, UAE", client: "Lisa Anderson", dates: "Nov 15-22, 2025", status: "active", bookings: 5 },
];

export function AdminTrips() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTrips = mockTrips.filter(trip =>
    trip.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "default";
      case "completed": return "secondary";
      case "pending": return "outline";
      default: return "secondary";
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1>Trip Management</h1>
        <p className="text-muted-foreground">View and manage all generated trips</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Trips</CardTitle>
              <CardDescription>A comprehensive list of all trip itineraries</CardDescription>
            </div>
            <Button>Create Trip</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by destination, client, or trip ID..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Trip ID</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTrips.map((trip) => (
                  <TableRow key={trip.id}>
                    <TableCell className="font-mono">{trip.id}</TableCell>
                    <TableCell>{trip.destination}</TableCell>
                    <TableCell>{trip.client}</TableCell>
                    <TableCell>{trip.dates}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(trip.status)}>
                        {trip.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{trip.bookings}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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
