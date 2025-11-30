import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Building2,
  Users,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Hospital,
  GraduationCap,
  Shield,
  Zap,
  MapPin,
  Camera,
  Edit,
  Trash2,
  Plus,
  Activity,
  BarChart3,
  TreePine,
  Building,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import StatsCard from "./StatsCard";
import ServiceModal from "./ServiceModal";
import IssueDetailsModal from "./IssueDetailsModal";

interface Service {
  id: string;
  name: string;
  type: string;
  address: string;
  contact: string;
  status: "active" | "maintenance" | "offline";
  lastUpdated: string;
}

interface Issue {
  id: string;
  title: string;
  location: string;
  category: string;
  status: "new" | "in-progress" | "resolved";
  priority: "low" | "medium" | "high";
  reportedBy: string;
  reportedAt: string;
  description: string;
  imageUrl?: string;
}

interface Amenity {
  id: string;
  name: string;
  type: string;
  location: string;
  facilities: string[];
  rating: number;
  status: "open" | "closed" | "maintenance";
}

export default function AdminDashboard() {
  const { toast } = useToast();
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  
  // Mock data
  const [services] = useState<Service[]>([
    {
      id: "1",
      name: "City General Hospital",
      type: "Hospital",
      address: "123 Main St",
      contact: "+1 234-567-8900",
      status: "active",
      lastUpdated: "2024-01-15",
    },
    {
      id: "2",
      name: "Central Public School",
      type: "School",
      address: "456 Education Ave",
      contact: "+1 234-567-8901",
      status: "active",
      lastUpdated: "2024-01-14",
    },
    {
      id: "3",
      name: "Police Station District 1",
      type: "Police Station",
      address: "789 Safety Blvd",
      contact: "911",
      status: "active",
      lastUpdated: "2024-01-15",
    },
  ]);

  const [issues] = useState<Issue[]>([
    {
      id: "1",
      title: "Street Light Malfunction",
      location: "Oak Street & 5th Ave",
      category: "Utilities",
      status: "in-progress",
      priority: "high",
      reportedBy: "John Doe",
      reportedAt: "2024-01-15 10:30",
      description: "Multiple street lights not working",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "2",
      title: "Pothole on Main Street",
      location: "Main St near City Hall",
      category: "Infrastructure",
      status: "new",
      priority: "medium",
      reportedBy: "Jane Smith",
      reportedAt: "2024-01-15 14:20",
      description: "Large pothole causing traffic issues",
    },
    {
      id: "3",
      title: "Park Bench Damage",
      location: "Central Park",
      category: "Amenities",
      status: "resolved",
      priority: "low",
      reportedBy: "Mike Johnson",
      reportedAt: "2024-01-14 09:15",
      description: "Vandalized bench needs replacement",
    },
  ]);

  const [amenities] = useState<Amenity[]>([
    {
      id: "1",
      name: "Central Park",
      type: "Park",
      location: "Downtown District",
      facilities: ["Playground", "Walking Trail", "Picnic Area"],
      rating: 4.5,
      status: "open",
    },
    {
      id: "2",
      name: "City Sports Complex",
      type: "Sports Facility",
      location: "North District",
      facilities: ["Basketball Court", "Tennis Court", "Swimming Pool"],
      rating: 4.8,
      status: "open",
    },
    {
      id: "3",
      name: "Community Center",
      type: "Community Hub",
      location: "East District",
      facilities: ["Event Hall", "Library", "Computer Lab"],
      rating: 4.2,
      status: "maintenance",
    },
  ]);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      active: "default",
      maintenance: "secondary",
      offline: "destructive",
      new: "destructive",
      "in-progress": "secondary",
      resolved: "default",
      open: "default",
      closed: "destructive",
    };
    
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const colors: Record<string, string> = {
      high: "bg-destructive text-destructive-foreground",
      medium: "bg-warning text-warning-foreground",
      low: "bg-secondary text-secondary-foreground",
    };
    
    return <Badge className={colors[priority]}>{priority}</Badge>;
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Population"
          value="250,000"
          icon={Users}
          trend="+2.5%"
          description="Active citizens"
        />
        <StatsCard
          title="Active Services"
          value="142"
          icon={Building2}
          trend="+8"
          description="Public services running"
        />
        <StatsCard
          title="Reported Issues"
          value="23"
          icon={AlertCircle}
          trend="-5"
          description="Pending resolution"
        />
        <StatsCard
          title="Service Rating"
          value="4.6/5"
          icon={TrendingUp}
          trend="+0.3"
          description="Average satisfaction"
        />
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="services" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="issues">Issues</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="amenities">Amenities</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
        </TabsList>

        {/* Services Tab */}
        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Public Services Management</CardTitle>
                  <CardDescription>
                    Manage hospitals, schools, police stations, and utilities
                  </CardDescription>
                </div>
                <Button onClick={() => setIsServiceModalOpen(true)} variant="gradient">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Service
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {services.map((service) => (
                    <TableRow key={service.id}>
                      <TableCell className="font-medium">{service.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {service.type === "Hospital" && <Hospital className="h-4 w-4" />}
                          {service.type === "School" && <GraduationCap className="h-4 w-4" />}
                          {service.type === "Police Station" && <Shield className="h-4 w-4" />}
                          {service.type}
                        </div>
                      </TableCell>
                      <TableCell>{service.address}</TableCell>
                      <TableCell>{getStatusBadge(service.status)}</TableCell>
                      <TableCell>{service.contact}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedService(service);
                              setIsServiceModalOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              toast({
                                title: "Service Deleted",
                                description: `${service.name} has been removed`,
                              });
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Issues Tab */}
        <TabsContent value="issues" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Issue Reports Management</CardTitle>
              <CardDescription>
                Track and resolve citizen-reported problems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Issues</SelectItem>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Issue</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Reported By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {issues.map((issue) => (
                      <TableRow key={issue.id}>
                        <TableCell className="font-medium">{issue.title}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {issue.location}
                          </div>
                        </TableCell>
                        <TableCell>{issue.category}</TableCell>
                        <TableCell>{getStatusBadge(issue.status)}</TableCell>
                        <TableCell>{getPriorityBadge(issue.priority)}</TableCell>
                        <TableCell>{issue.reportedBy}</TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedIssue(issue)}
                          >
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
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Service Usage Trends</CardTitle>
                <CardDescription>Monthly service utilization</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center bg-muted rounded-lg">
                  <BarChart3 className="h-12 w-12 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Issue Resolution Time</CardTitle>
                <CardDescription>Average time to resolve by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Infrastructure</span>
                    <span className="font-bold">2.5 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Utilities</span>
                    <span className="font-bold">1.8 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Amenities</span>
                    <span className="font-bold">3.2 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Public Safety</span>
                    <span className="font-bold">0.5 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Problem Areas Analysis</CardTitle>
              <CardDescription>Locations with most reported issues</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["Downtown District", "North Industrial Zone", "East Residential Area"].map((area, index) => (
                  <div key={area} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{area}</p>
                        <p className="text-sm text-muted-foreground">{15 - index * 3} issues this month</p>
                      </div>
                    </div>
                    <Badge variant={index === 0 ? "destructive" : "secondary"}>
                      {index === 0 ? "High Priority" : "Monitor"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Amenities Tab */}
        <TabsContent value="amenities" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>City Amenities Management</CardTitle>
                  <CardDescription>
                    Parks, sports facilities, and community centers
                  </CardDescription>
                </div>
                <Button variant="gradient">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Amenity
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {amenities.map((amenity) => (
                  <Card key={amenity.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                          {amenity.type === "Park" && <TreePine className="h-5 w-5 text-secondary" />}
                          {amenity.type === "Sports Facility" && <Activity className="h-5 w-5 text-primary" />}
                          {amenity.type === "Community Hub" && <Building className="h-5 w-5 text-accent" />}
                          <CardTitle className="text-lg">{amenity.name}</CardTitle>
                        </div>
                        {getStatusBadge(amenity.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          {amenity.location}
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-1">Facilities:</p>
                          <div className="flex flex-wrap gap-1">
                            {amenity.facilities.map((facility) => (
                              <Badge key={facility} variant="outline" className="text-xs">
                                {facility}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            {"⭐".repeat(Math.floor(amenity.rating))}
                            <span className="text-sm text-muted-foreground">({amenity.rating})</span>
                          </div>
                          <Button size="sm" variant="ghost">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>City At A Glance</CardTitle>
                <CardDescription>Real-time city statistics and alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-card rounded-lg">
                      <p className="text-sm text-muted-foreground">Emergency Services</p>
                      <p className="text-2xl font-bold">All Operational</p>
                      <Badge className="mt-2 bg-success text-success-foreground">100% Available</Badge>
                    </div>
                    <div className="p-4 bg-gradient-card rounded-lg">
                      <p className="text-sm text-muted-foreground">Traffic Status</p>
                      <p className="text-2xl font-bold">Moderate</p>
                      <Badge className="mt-2 bg-warning text-warning-foreground">3 Congestion Points</Badge>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-card rounded-lg">
                      <p className="text-sm text-muted-foreground">Air Quality Index</p>
                      <p className="text-2xl font-bold">Good (42)</p>
                      <Badge className="mt-2 bg-success text-success-foreground">Healthy</Badge>
                    </div>
                    <div className="p-4 bg-gradient-card rounded-lg">
                      <p className="text-sm text-muted-foreground">Public Transport</p>
                      <p className="text-2xl font-bold">On Schedule</p>
                      <Badge className="mt-2" variant="default">98% On-time</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Latest system events</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {[
                      { icon: AlertCircle, text: "New issue reported in Downtown", time: "5 min ago", color: "text-destructive" },
                      { icon: CheckCircle, text: "Street light fixed on Oak St", time: "1 hour ago", color: "text-success" },
                      { icon: Zap, text: "Power outage resolved", time: "2 hours ago", color: "text-warning" },
                      { icon: Building2, text: "New hospital registered", time: "3 hours ago", color: "text-primary" },
                      { icon: Clock, text: "Maintenance scheduled", time: "5 hours ago", color: "text-muted-foreground" },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-0">
                        <activity.icon className={`h-4 w-4 mt-0.5 ${activity.color}`} />
                        <div className="flex-1">
                          <p className="text-sm">{activity.text}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <ServiceModal
        isOpen={isServiceModalOpen}
        onClose={() => {
          setIsServiceModalOpen(false);
          setSelectedService(null);
        }}
        service={selectedService}
      />
      
      {selectedIssue && (
        <IssueDetailsModal
          issue={selectedIssue}
          isOpen={!!selectedIssue}
          onClose={() => setSelectedIssue(null)}
        />
      )}
    </div>
  );
}