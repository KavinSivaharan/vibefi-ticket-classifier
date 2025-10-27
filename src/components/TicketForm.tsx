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
    <Card className="p-6 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="channel" className="text-gray-900 font-medium text-sm">Support Channel</Label>
          <Select value={channel} onValueChange={setChannel} disabled={isLoading}>
            <SelectTrigger id="channel" className="bg-white border-gray-300 h-11 hover:border-purple-300 focus:border-purple-500 focus:ring-purple-500/20 transition-colors">
              <SelectValue placeholder="Select channel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="email">📧 Email</SelectItem>
              <SelectItem value="chat">💬 Live Chat</SelectItem>
              <SelectItem value="phone">📞 Phone</SelectItem>
              <SelectItem value="social">📱 Social Media</SelectItem>
              <SelectItem value="portal">🌐 Customer Portal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="severity" className="text-gray-900 font-medium text-sm">Severity Level</Label>
          <Select value={severity} onValueChange={setSeverity} disabled={isLoading}>
            <SelectTrigger id="severity" className="bg-white border-gray-300 h-11 hover:border-purple-300 focus:border-purple-500 focus:ring-purple-500/20 transition-colors">
              <SelectValue placeholder="Select severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">🟢 Low - Minor inconvenience</SelectItem>
              <SelectItem value="medium">🟡 Medium - Service degradation</SelectItem>
              <SelectItem value="high">🟠 High - Service outage</SelectItem>
              <SelectItem value="critical">🔴 Critical - Security or data breach</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="summary" className="text-gray-900 font-medium text-sm">Issue Summary</Label>
          <Textarea
            id="summary"
            placeholder="Describe the banking support issue in detail..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            disabled={isLoading}
            className="min-h-32 bg-white border-gray-300 resize-none hover:border-purple-300 focus:border-purple-500 focus:ring-purple-500/20 transition-colors"
          />
        </div>

        <Button
          type="submit"
          disabled={!channel || !severity || !summary || isLoading}
          className="w-full h-11 font-medium text-white shadow-sm hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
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
