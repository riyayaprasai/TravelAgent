import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Search, Eye, Edit, Trash2, Loader2 } from "lucide-react";
import { tripAPI } from "../lib/api";
import { toast } from "sonner";

export function AdminTrips() {
  const [searchQuery, setSearchQuery] = useState("");
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      setLoading(true);
      const data = await tripAPI.getAllAdmin();
      setTrips(data);
    } catch (error: any) {
      toast.error("Failed to load trips");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this trip?")) return;
    try {
      await tripAPI.delete(id);
      toast.success("Trip deleted successfully");
      loadTrips();
    } catch (error: any) {
      toast.error("Failed to delete trip");
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const formatDateRange = (start: string, end: string) => {
    if (!start || !end) return "N/A";
    return `${formatDate(start)} - ${formatDate(end)}`;
  };

  const filteredTrips = trips.filter(trip =>
    trip.destination?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.userId?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip._id?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "default";
      case "completed": return "secondary";
      case "pending": return "outline";
      default: return "secondary";
    }
  };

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
                  <TableHead>Travelers</TableHead>
                  <TableHead>Budget</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTrips.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No trips found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTrips.map((trip) => (
                    <TableRow key={trip._id}>
                      <TableCell className="font-mono text-xs">{trip._id?.slice(-8)}</TableCell>
                      <TableCell>{trip.destination || "N/A"}</TableCell>
                      <TableCell>{trip.userId?.name || trip.userId?.email || "Unknown"}</TableCell>
                      <TableCell>{formatDateRange(trip.startDate, trip.endDate)}</TableCell>
                      <TableCell>{trip.travelers || "N/A"}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{trip.budget || "N/A"}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(trip.status || "draft")}>
                          {trip.status || "draft"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(trip._id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
