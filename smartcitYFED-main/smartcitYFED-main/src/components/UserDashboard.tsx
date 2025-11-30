import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Hospital,
  GraduationCap,
  Shield,
  Bus,
  Zap,
  MapPin,
  Phone,
  Clock,
  Search,
  Camera,
  Send,
  AlertCircle,
  CheckCircle,
  Star,
  Navigation,
  TreePine,
  Activity,
  Building,
  MessageSquare,
  ThumbsUp,
  Info,
  Calendar,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Service {
  id: string;
  name: string;
  type: string;
  address: string;
  contact: string;
  hours: string;
  distance: string;
  rating: number;
}

interface Issue {
  id: string;
  title: string;
  location: string;
  status: "submitted" | "in-progress" | "resolved";
  submittedAt: string;
  description: string;
}

interface Amenity {
  id: string;
  name: string;
  type: string;
  location: string;
  facilities: string[];
  rating: number;
  hours: string;
  distance: string;
}

export default function UserDashboard() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [issueCategory, setIssueCategory] = useState("");
  const [issueLocation, setIssueLocation] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState("");

  // Mock data
  const services: Service[] = [
    {
      id: "1",
      name: "City General Hospital",
      type: "Hospital",
      address: "123 Main St",
      contact: "+1 234-567-8900",
      hours: "24/7",
      distance: "2.5 km",
      rating: 4.5,
    },
    {
      id: "2",
      name: "Central Public School",
      type: "School",
      address: "456 Education Ave",
      contact: "+1 234-567-8901",
      hours: "8:00 AM - 3:00 PM",
      distance: "1.2 km",
      rating: 4.8,
    },
    {
      id: "3",
      name: "Police Station District 1",
      type: "Police Station",
      address: "789 Safety Blvd",
      contact: "911",
      hours: "24/7",
      distance: "3.0 km",
      rating: 4.2,
    },
  ];

  const myIssues: Issue[] = [
    {
      id: "1",
      title: "Street Light Not Working",
      location: "Oak Street near Park",
      status: "in-progress",
      submittedAt: "2024-01-14",
      description: "The street light has been out for a week",
    },
    {
      id: "2",
      title: "Garbage Collection Missed",
      location: "123 Residential Lane",
      status: "resolved",
      submittedAt: "2024-01-10",
      description: "Weekly garbage collection was missed",
    },
  ];

  const amenities: Amenity[] = [
    {
      id: "1",
      name: "Central Park",
      type: "Park",
      location: "Downtown District",
      facilities: ["Playground", "Walking Trail", "Picnic Area", "Lake"],
      rating: 4.5,
      hours: "6:00 AM - 10:00 PM",
      distance: "0.8 km",
    },
    {
      id: "2",
      name: "City Sports Complex",
      type: "Sports Facility",
      location: "North District",
      facilities: ["Basketball Court", "Tennis Court", "Swimming Pool", "Gym"],
      rating: 4.8,
      hours: "5:00 AM - 11:00 PM",
      distance: "2.1 km",
    },
    {
      id: "3",
      name: "Public Library",
      type: "Library",
      location: "Education Quarter",
      facilities: ["Reading Rooms", "Computer Lab", "Study Areas", "Cafe"],
      rating: 4.6,
      hours: "9:00 AM - 8:00 PM",
      distance: "1.5 km",
    },
  ];

  const transportInfo = {
    buses: [
      { route: "Route 1", nextArrival: "5 min", destination: "Downtown" },
      { route: "Route 5", nextArrival: "12 min", destination: "Airport" },
      { route: "Route 8", nextArrival: "20 min", destination: "University" },
    ],
    traffic: "Moderate - Expected delays on Main St",
    parking: "85% occupied in Downtown area",
  };

  const getServiceIcon = (type: string) => {
    switch (type) {
      case "Hospital":
        return Hospital;
      case "School":
        return GraduationCap;
      case "Police Station":
        return Shield;
      default:
        return Building;
    }
  };

  const getAmenityIcon = (type: string) => {
    switch (type) {
      case "Park":
        return TreePine;
      case "Sports Facility":
        return Activity;
      case "Library":
        return Building;
      default:
        return Building;
    }
  };

  const handleReportIssue = () => {
    if (!issueCategory || !issueLocation || !issueDescription) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Issue Reported Successfully",
      description: "Your report has been submitted and will be reviewed shortly",
    });

    // Reset form
    setIssueCategory("");
    setIssueLocation("");
    setIssueDescription("");
  };

  const handleSubmitFeedback = () => {
    if (feedbackRating === 0) {
      toast({
        title: "Rating Required",
        description: "Please select a rating before submitting",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Feedback Submitted",
      description: "Thank you for your valuable feedback!",
    });

    // Reset form
    setFeedbackRating(0);
    setFeedbackComment("");
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-hero min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-6">Citizen Dashboard</h1>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Reports</p>
                  <p className="text-2xl font-bold">2</p>
                </div>
                <AlertCircle className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Resolved Issues</p>
                  <p className="text-2xl font-bold">5</p>
                </div>
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Services Nearby</p>
                  <p className="text-2xl font-bold">15</p>
                </div>
                <MapPin className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Air Quality</p>
                  <p className="text-2xl font-bold">Good</p>
                </div>
                <Info className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="services" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="report">Report Issue</TabsTrigger>
            <TabsTrigger value="transport">Transport</TabsTrigger>
            <TabsTrigger value="amenities">Amenities</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
          </TabsList>

          {/* Services Directory */}
          <TabsContent value="services" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>City Services Directory</CardTitle>
                <CardDescription>
                  Find and access essential city services near you
                </CardDescription>
                <div className="relative mt-4">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services
                    .filter((service) =>
                      service.name.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((service) => {
                      const Icon = getServiceIcon(service.type);
                      return (
                        <Card key={service.id} className="hover:shadow-lg transition-shadow">
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-2">
                                <Icon className="h-5 w-5 text-primary" />
                                <CardTitle className="text-lg">{service.name}</CardTitle>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span>{service.address}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span>{service.contact}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>{service.hours}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Navigation className="h-4 w-4 text-muted-foreground" />
                                <span>{service.distance} away</span>
                              </div>
                              <div className="flex items-center gap-1 pt-2">
                                {"⭐".repeat(Math.floor(service.rating))}
                                <span className="text-muted-foreground">({service.rating})</span>
                              </div>
                              <Button className="w-full mt-2" variant="secondary">
                                Get Directions
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Report Issue */}
          <TabsContent value="report" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Report an Issue</CardTitle>
                <CardDescription>
                  Help us improve the city by reporting problems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="category">Issue Category</Label>
                      <Select value={issueCategory} onValueChange={setIssueCategory}>
                        <SelectTrigger id="category">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="infrastructure">Infrastructure</SelectItem>
                          <SelectItem value="utilities">Utilities</SelectItem>
                          <SelectItem value="sanitation">Sanitation</SelectItem>
                          <SelectItem value="safety">Public Safety</SelectItem>
                          <SelectItem value="amenities">Amenities</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="location">Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="location"
                          placeholder="Enter location or address"
                          value={issueLocation}
                          onChange={(e) => setIssueLocation(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe the issue in detail..."
                        value={issueDescription}
                        onChange={(e) => setIssueDescription(e.target.value)}
                        rows={4}
                      />
                    </div>

                    <div>
                      <Label>Upload Photo (Optional)</Label>
                      <div className="mt-2 border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                        <Camera className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload or drag and drop
                        </p>
                      </div>
                    </div>

                    <Button onClick={handleReportIssue} className="w-full" variant="gradient">
                      <Send className="h-4 w-4 mr-2" />
                      Submit Report
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold">My Reported Issues</h3>
                    <ScrollArea className="h-[400px]">
                      <div className="space-y-3">
                        {myIssues.map((issue) => (
                          <Card key={issue.id}>
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                  <p className="font-medium">{issue.title}</p>
                                  <p className="text-sm text-muted-foreground">
                                    <MapPin className="inline h-3 w-3 mr-1" />
                                    {issue.location}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {issue.description}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    Submitted: {issue.submittedAt}
                                  </p>
                                </div>
                                <Badge
                                  variant={
                                    issue.status === "resolved"
                                      ? "default"
                                      : issue.status === "in-progress"
                                      ? "secondary"
                                      : "destructive"
                                  }
                                >
                                  {issue.status}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transport & Utilities */}
          <TabsContent value="transport" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Public Transport</CardTitle>
                  <CardDescription>Real-time bus schedules and routes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {transportInfo.buses.map((bus, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                          <Bus className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium">{bus.route}</p>
                            <p className="text-sm text-muted-foreground">To {bus.destination}</p>
                          </div>
                        </div>
                        <Badge variant="secondary">{bus.nextArrival}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Traffic & Parking</CardTitle>
                  <CardDescription>Current traffic conditions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-warning/10 rounded-lg border border-warning/20">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="h-5 w-5 text-warning" />
                        <p className="font-medium">Traffic Alert</p>
                      </div>
                      <p className="text-sm">{transportInfo.traffic}</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Downtown Parking</p>
                          <p className="text-lg font-medium">{transportInfo.parking}</p>
                        </div>
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Utility Services</CardTitle>
                <CardDescription>Water, electricity, and waste management schedules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gradient-card rounded-lg">
                    <Zap className="h-6 w-6 text-warning mb-2" />
                    <p className="font-medium">Electricity</p>
                    <p className="text-sm text-muted-foreground">No scheduled outages</p>
                    <Badge className="mt-2 bg-success text-success-foreground">Normal</Badge>
                  </div>
                  <div className="p-4 bg-gradient-card rounded-lg">
                    <Building className="h-6 w-6 text-primary mb-2" />
                    <p className="font-medium">Water Supply</p>
                    <p className="text-sm text-muted-foreground">Maintenance: Tue 2-4 PM</p>
                    <Badge className="mt-2 bg-warning text-warning-foreground">Scheduled</Badge>
                  </div>
                  <div className="p-4 bg-gradient-card rounded-lg">
                    <Calendar className="h-6 w-6 text-secondary mb-2" />
                    <p className="font-medium">Waste Collection</p>
                    <p className="text-sm text-muted-foreground">Next: Monday 7 AM</p>
                    <Badge className="mt-2" variant="default">Weekly</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Amenities */}
          <TabsContent value="amenities" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Public Amenities</CardTitle>
                <CardDescription>
                  Explore parks, sports facilities, and community centers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {amenities.map((amenity) => {
                    const Icon = getAmenityIcon(amenity.type);
                    return (
                      <Card key={amenity.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-center gap-2">
                            <Icon className="h-5 w-5 text-primary" />
                            <CardTitle className="text-lg">{amenity.name}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span>{amenity.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span>{amenity.hours}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Navigation className="h-4 w-4 text-muted-foreground" />
                              <span>{amenity.distance} away</span>
                            </div>
                            <div>
                              <p className="font-medium mb-1">Facilities:</p>
                              <div className="flex flex-wrap gap-1">
                                {amenity.facilities.map((facility) => (
                                  <Badge key={facility} variant="outline" className="text-xs">
                                    {facility}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 pt-2">
                              {"⭐".repeat(Math.floor(amenity.rating))}
                              <span className="text-muted-foreground">({amenity.rating})</span>
                            </div>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button className="w-full mt-2" variant="outline">
                                  View Details
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>{amenity.name}</DialogTitle>
                                  <DialogDescription>
                                    {amenity.type} - {amenity.location}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <h4 className="font-medium mb-2">Available Facilities</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                      {amenity.facilities.map((facility) => (
                                        <div key={facility} className="flex items-center gap-2">
                                          <CheckCircle className="h-4 w-4 text-success" />
                                          <span className="text-sm">{facility}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-medium mb-2">Operating Hours</h4>
                                    <p className="text-sm">{amenity.hours}</p>
                                  </div>
                                  <Button className="w-full" variant="gradient">
                                    Get Directions
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Feedback Hub */}
          <TabsContent value="feedback" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Feedback Hub</CardTitle>
                <CardDescription>
                  Help us improve city services with your feedback
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Select Service/Amenity</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose what to rate" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hospital">City General Hospital</SelectItem>
                          <SelectItem value="park">Central Park</SelectItem>
                          <SelectItem value="transport">Public Transport</SelectItem>
                          <SelectItem value="utilities">Utility Services</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Your Rating</Label>
                      <div className="flex gap-2 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setFeedbackRating(star)}
                            className="transition-transform hover:scale-110"
                          >
                            <Star
                              className={`h-8 w-8 ${
                                star <= feedbackRating
                                  ? "fill-warning text-warning"
                                  : "text-muted-foreground"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="feedback">Your Feedback</Label>
                      <Textarea
                        id="feedback"
                        placeholder="Share your experience and suggestions..."
                        value={feedbackComment}
                        onChange={(e) => setFeedbackComment(e.target.value)}
                        rows={4}
                      />
                    </div>

                    <Button onClick={handleSubmitFeedback} className="w-full" variant="gradient">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Submit Feedback
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold">Recent Community Feedback</h3>
                    <ScrollArea className="h-[400px]">
                      <div className="space-y-3">
                        {[
                          {
                            service: "Central Park",
                            rating: 5,
                            comment: "Beautiful park with great facilities!",
                            user: "Anonymous",
                            date: "2 days ago",
                          },
                          {
                            service: "Public Transport",
                            rating: 4,
                            comment: "Buses are mostly on time. Could use more routes.",
                            user: "Anonymous",
                            date: "3 days ago",
                          },
                          {
                            service: "City Hospital",
                            rating: 4,
                            comment: "Good medical care but long wait times.",
                            user: "Anonymous",
                            date: "1 week ago",
                          },
                        ].map((feedback, index) => (
                          <Card key={index}>
                            <CardContent className="p-4">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <p className="font-medium">{feedback.service}</p>
                                  <div className="flex items-center gap-1">
                                    {"⭐".repeat(feedback.rating)}
                                  </div>
                                </div>
                                <p className="text-sm">{feedback.comment}</p>
                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                  <span>{feedback.user}</span>
                                  <span>{feedback.date}</span>
                                </div>
                                <Button size="sm" variant="ghost" className="w-full">
                                  <ThumbsUp className="h-4 w-4 mr-2" />
                                  Helpful
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}