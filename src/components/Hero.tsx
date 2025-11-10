import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Sparkles, Calendar, Map, BarChart3 } from "lucide-react";

export function Hero() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-4">
          <Sparkles className="h-4 w-4" />
          <span className="text-sm">AI-Powered Trip Planning</span>
        </div>
        
        <h1 className="text-5xl">
          Modernize Your Travel Agency with AI
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Create personalized trip itineraries in seconds with AI. Empower your clients with custom travel plans while gaining valuable insights into your business operations.
        </p>

        <div className="flex gap-4 justify-center pt-4">
          <Link to="/generate">
            <Button size="lg">
              Generate Trip
            </Button>
          </Link>
          <Link to="/admin">
            <Button variant="outline" size="lg">
              View Dashboard
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pt-16">
          <div className="space-y-2">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3>AI-Powered</h3>
            <p className="text-muted-foreground text-sm">
              Generate detailed itineraries tailored to client preferences in seconds
            </p>
          </div>

          <div className="space-y-2">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
              <Calendar className="h-6 w-6" />
            </div>
            <h3>Easy Booking</h3>
            <p className="text-muted-foreground text-sm">
              Streamlined booking system integrated into the platform
            </p>
          </div>

          <div className="space-y-2">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3>Business Insights</h3>
            <p className="text-muted-foreground text-sm">
              Track metrics and gain insights through interactive analytics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
