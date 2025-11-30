import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Clock, User, Camera, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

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

interface IssueDetailsModalProps {
  issue: Issue;
  isOpen: boolean;
  onClose: () => void;
}

export default function IssueDetailsModal({ issue, isOpen, onClose }: IssueDetailsModalProps) {
  const { toast } = useToast();
  const [status, setStatus] = useState(issue.status);
  const [notes, setNotes] = useState("");

  const handleUpdateStatus = () => {
    toast({
      title: "Status Updated",
      description: `Issue status changed to ${status}`,
    });
    onClose();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive text-destructive-foreground";
      case "medium":
        return "bg-warning text-warning-foreground";
      case "low":
        return "bg-secondary text-secondary-foreground";
      default:
        return "";
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" => {
    switch (status) {
      case "resolved":
        return "default";
      case "in-progress":
        return "secondary";
      case "new":
        return "destructive";
      default:
        return "default";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="text-xl">{issue.title}</DialogTitle>
          <DialogDescription>
            Issue ID: #{issue.id} | Category: {issue.category}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Issue Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{issue.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>Reported by: {issue.reportedBy}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Reported: {issue.reportedAt}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Priority:</span>
                <Badge className={getPriorityColor(issue.priority)}>
                  {issue.priority.toUpperCase()}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Status:</span>
                <Badge variant={getStatusVariant(issue.status)}>
                  {issue.status.replace("-", " ").toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Description</Label>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm">{issue.description}</p>
            </div>
          </div>

          {/* Image */}
          {issue.imageUrl && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Attached Photo</Label>
              <div className="relative h-48 bg-muted rounded-lg flex items-center justify-center">
                <Camera className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground ml-2">
                  Photo evidence attached
                </span>
              </div>
            </div>
          )}

          {/* Update Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Update Status</Label>
            <Select value={status} onValueChange={(value: "new" | "in-progress" | "resolved") => setStatus(value)}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Admin Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Admin Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about the resolution or next steps..."
              rows={3}
            />
          </div>

          {/* Priority Alert */}
          {issue.priority === "high" && (
            <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm font-medium">
                High priority issue - Immediate attention required
              </span>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="gradient" onClick={handleUpdateStatus}>
            Update Status
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}