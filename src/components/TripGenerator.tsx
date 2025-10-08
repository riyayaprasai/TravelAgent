import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Sparkles, Loader2, MapPin, Calendar, Users, DollarSign } from "lucide-react";

export function TripGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [itinerary, setItinerary] = useState<any>(null);
  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: "2",
    budget: "moderate",
    interests: "",
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      setItinerary({
        destination: formData.destination,
        duration: "5 days",
        days: [
          {
            day: 1,
            title: "Arrival & City Exploration",
            activities: [
              { time: "10:00 AM", activity: "Arrive and check into hotel", location: "Downtown" },
              { time: "2:00 PM", activity: "Walking tour of historic district", location: "Old Town" },
              { time: "7:00 PM", activity: "Dinner at local restaurant", location: "Harbor Area" },
            ]
          },
          {
            day: 2,
            title: "Cultural Immersion",
            activities: [
              { time: "9:00 AM", activity: "Visit National Museum", location: "Museum District" },
              { time: "1:00 PM", activity: "Lunch at traditional cafe", location: "City Center" },
              { time: "3:00 PM", activity: "Art gallery tour", location: "Arts Quarter" },
            ]
          },
          {
            day: 3,
            title: "Adventure Day",
            activities: [
              { time: "8:00 AM", activity: "Hiking expedition", location: "National Park" },
              { time: "12:00 PM", activity: "Picnic lunch", location: "Scenic Overlook" },
              { time: "4:00 PM", activity: "Return to city", location: "Downtown" },
            ]
          },
        ]
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1>Generate Your Perfect Trip</h1>
          <p className="text-muted-foreground mt-2">
            Tell us your preferences and let AI create a personalized itinerary
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Trip Details</CardTitle>
              <CardDescription>Enter your travel preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGenerate} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input
                    id="destination"
                    placeholder="e.g., Paris, France"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelers">Number of Travelers</Label>
                  <Select value={formData.travelers} onValueChange={(value) => setFormData({ ...formData, travelers: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 person</SelectItem>
                      <SelectItem value="2">2 people</SelectItem>
                      <SelectItem value="3">3 people</SelectItem>
                      <SelectItem value="4">4 people</SelectItem>
                      <SelectItem value="5+">5+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Budget Level</Label>
                  <Select value={formData.budget} onValueChange={(value) => setFormData({ ...formData, budget: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Budget-Friendly</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interests">Interests & Preferences</Label>
                  <Textarea
                    id="interests"
                    placeholder="e.g., art, history, food, adventure, relaxation..."
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isGenerating}>
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Itinerary...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Itinerary
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div>
            {itinerary ? (
              <Card>
                <CardHeader>
                  <CardTitle>Your Personalized Itinerary</CardTitle>
                  <CardDescription>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{itinerary.destination}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{itinerary.duration}</span>
                      </div>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {itinerary.days.map((day: any) => (
                    <div key={day.day} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                          {day.day}
                        </div>
                        <h4>{day.title}</h4>
                      </div>
                      <div className="ml-10 space-y-3">
                        {day.activities.map((activity: any, idx: number) => (
                          <div key={idx} className="border-l-2 border-muted pl-4 pb-3">
                            <div className="text-sm text-muted-foreground">{activity.time}</div>
                            <div>{activity.activity}</div>
                            <div className="text-sm text-muted-foreground">{activity.location}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  <Button className="w-full mt-6">
                    <Calendar className="mr-2 h-4 w-4" />
                    Book This Trip
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-12">
                  <Sparkles className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Fill out the form and click "Generate Itinerary" to see your personalized trip plan
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
