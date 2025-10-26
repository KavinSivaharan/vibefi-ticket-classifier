import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";

interface TicketFormProps {
  onSubmit: (ticket: { channel: string; severity: string; summary: string }) => void;
  isLoading: boolean;
}

export const TicketForm = ({ onSubmit, isLoading }: TicketFormProps) => {
  const [channel, setChannel] = useState("");
  const [severity, setSeverity] = useState("");
  const [summary, setSummary] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (channel && severity && summary) {
      onSubmit({ channel, severity, summary });
    }
  };

  return (
    <Card className="p-6 shadow-2xl bg-white/95 backdrop-blur-md border-white/20 hover:shadow-[0_20px_60px_-10px_rgba(217,70,201,0.4)] transition-all duration-300 glass-card">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="channel" className="text-gray-900 font-bold">Support Channel</Label>
          <Select value={channel} onValueChange={setChannel} disabled={isLoading}>
            <SelectTrigger id="channel" className="bg-white border-gray-300">
              <SelectValue placeholder="Select channel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="chat">Live Chat</SelectItem>
              <SelectItem value="phone">Phone</SelectItem>
              <SelectItem value="social">Social Media</SelectItem>
              <SelectItem value="portal">Customer Portal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="severity" className="text-gray-900 font-bold">Severity Level</Label>
          <Select value={severity} onValueChange={setSeverity} disabled={isLoading}>
            <SelectTrigger id="severity" className="bg-white border-gray-300">
              <SelectValue placeholder="Select severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low - Minor inconvenience</SelectItem>
              <SelectItem value="medium">Medium - Service degradation</SelectItem>
              <SelectItem value="high">High - Service outage</SelectItem>
              <SelectItem value="critical">Critical - Security or data breach</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="summary" className="text-gray-900 font-bold">Issue Summary</Label>
          <Textarea
            id="summary"
            placeholder="Describe the banking support issue in detail..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            disabled={isLoading}
            className="min-h-32 bg-white border-gray-300 resize-none"
          />
        </div>

        <Button
          type="submit"
          disabled={!channel || !severity || !summary || isLoading}
          className="w-full font-bold text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group"
          style={{ background: 'linear-gradient(135deg, #D946C9 0%, #7C3AED 100%)' }}
        >
          <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing Ticket...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Classify Ticket
            </>
          )}
        </Button>
      </form>
    </Card>
  );
};
