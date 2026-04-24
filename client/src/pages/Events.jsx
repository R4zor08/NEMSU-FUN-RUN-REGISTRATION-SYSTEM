import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Calendar, Clock, MapPin, Users, Trophy, Shirt } from 'lucide-react';

export function Events() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Event Information</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Everything you need to know about the NEMSU Fun Run 2025
        </p>

        <div className="max-w-4xl mx-auto space-y-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Calendar className="h-6 w-6 mr-3 text-blue-400" />
                Event Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Date</h3>
                  <p className="text-muted-foreground">June 15, 2025</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Assembly Time</h3>
                  <p className="text-muted-foreground">5:00 AM</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Race Start Times</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>5:30 AM - 10K Start</li>
                  <li>5:45 AM - 5K Start</li>
                  <li>6:00 AM - 3K Start</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <MapPin className="h-6 w-6 mr-3 text-blue-400" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                NEMSU Campus, Surigao del Sur
              </p>
              <p className="text-sm text-muted-foreground">
                The race will start and finish at the university main campus. The route will take participants 
                through scenic areas around the campus and nearby community.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Shirt className="h-6 w-6 mr-3 text-blue-400" />
                Race Kit Inclusions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Race Bib with timing chip
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Event T-shirt (select your size during registration)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Race Bag
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Water Bottle
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Sponsor Flyers and Vouchers
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Trophy className="h-6 w-6 mr-3 text-blue-400" />
                Awards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                All finishers will receive a commemorative medal. Special awards will be given to:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>Top 3 male and female finishers in each category</li>
                <li>Oldest and youngest participants</li>
                <li>Largest group/team</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Users className="h-6 w-6 mr-3 text-blue-400" />
                Important Reminders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                  Please arrive at least 30 minutes before your category start time
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                  Bring your QR code or valid ID for race kit collection
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                  Hydration stations will be available every 1km
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                  Medical stations will be positioned along the route
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                  Wear comfortable running attire and shoes
                </li>
              </ul>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button size="lg" className="bg-blue-500 hover:bg-blue-600">
              Register Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
