import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Building2, User, Lock, Mail, Shield, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "/URBAN-TECH.png";


export default function Login() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [role, setRole] = useState<"admin" | "user">("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      if (email && password) {
        // Store role in session storage
        sessionStorage.setItem("userRole", role);
        sessionStorage.setItem("userEmail", email);
        
        toast({
          title: "Welcome to Smart City",
          description: `Logged in as ${role === "admin" ? "Administrator" : "Citizen"}`,
        });

        // Redirect based on role
        if (role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/user/dashboard");
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
      
      <Card className="w-full max-w-md relative z-10 shadow-xl bg-card/95 backdrop-blur-sm">
        <CardHeader className="text-center space-y-2">
  <div className="flex justify-center mb-4">
    <img src="/urban-tech.png" alt="Urban Tech Logo" className="h-12 w-12" />
  </div>
  <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
    Smart City Portal
  </CardTitle>
  <CardDescription>
    Access city services and manage urban infrastructure
  </CardDescription>
</CardHeader>


        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div className="space-y-3">
              <Label>Select Your Role</Label>
              <RadioGroup value={role} onValueChange={(value) => setRole(value as "admin" | "user")}>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label
                      htmlFor="user"
                      className={`flex items-center justify-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        role === "user"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem value="user" id="user" className="sr-only" />
                      <Users className="h-5 w-5" />
                      <span className="font-medium">Citizen</span>
                    </label>
                  </div>
                  <div className="flex-1">
                    <label
                      htmlFor="admin"
                      className={`flex items-center justify-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        role === "admin"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem value="admin" id="admin" className="sr-only" />
                      <Shield className="h-5 w-5" />
                      <span className="font-medium">Admin</span>
                    </label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isLoading}
              variant="gradient"
            >
              {isLoading ? "Signing in..." : `Sign in as ${role === "admin" ? "Admin" : "Citizen"}`}
            </Button>

            {/* Demo Credentials */}
            <div className="text-center text-sm text-muted-foreground">
              <p>Demo credentials:</p>
              <p className="font-mono">admin@smartcity.gov / user@citizen.com</p>
              <p className="font-mono">Password: demo123</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}