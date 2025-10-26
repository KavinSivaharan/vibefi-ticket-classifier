import { useState } from "react";
import { TicketForm } from "@/components/TicketForm";
import { ClassificationResult } from "@/components/ClassificationResult";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

interface ClassificationResponse {
  decision: string;
  reasoning: string;
  actionChecklist: string[];
}

const Index = () => {
  const [result, setResult] = useState<ClassificationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [devMode, setDevMode] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [jsonResponse, setJsonResponse] = useState('');

  const handleSubmit = async (ticket: { channel: string; severity: string; summary: string }) => {
    setIsLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('classify-ticket', {
        body: { ticket }
      });

      if (error) throw error;

      setResult(data);
      toast.success("Ticket classified successfully");
    } catch (error) {
      console.error('Classification error:', error);
      toast.error("Failed to classify ticket. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleJsonSubmit = async () => {
    setIsLoading(true);
    setJsonResponse('');
    setResult(null);

    try {
      const parsed = JSON.parse(jsonInput);
      const { data, error } = await supabase.functions.invoke('classify-ticket', {
        body: parsed
      });

      if (error) throw error;

      setResult(data);
      setJsonResponse(JSON.stringify(data, null, 2));
      toast.success("JSON test successful");
    } catch (error) {
      console.error('JSON test error:', error);
      const errorMsg = error instanceof Error ? error.message : 'Invalid JSON or API error';
      setJsonResponse(`Error: ${errorMsg}`);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #D946C9 0%, #7C3AED 100%)' }}>
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      {/* Header */}
      <header className="backdrop-blur-md bg-white/5 sticky top-0 z-50 border-b border-white/10 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-white">VibeFI AI</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16 space-y-6 animate-fade-in-up">
          <div className="inline-block">
            <Sparkles className="h-8 w-8 text-white/80 mx-auto mb-4 animate-float" />
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
            Banking Support <span className="gradient-text bg-clip-text">Tickets</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed">
            AI-powered classification and action plans for your support tickets
          </p>
          <div className="flex items-center justify-center gap-2 text-white/70">
            <div className="h-1 w-1 rounded-full bg-white/70 animate-pulse"></div>
            <span className="text-sm font-medium">Powered by Gemini 2.5 Flash</span>
            <div className="h-1 w-1 rounded-full bg-white/70 animate-pulse"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                  <Sparkles className="h-6 w-6 text-white animate-pulse" />
                </div>
                <h2 className="text-2xl font-bold text-white">Submit Support Ticket</h2>
              </div>
              <p className="text-white/80 text-lg leading-relaxed">
                Enter ticket details to receive an AI-powered classification and action plan
              </p>
            </div>
            <TicketForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-white">Classification Results</h2>
              <p className="text-white/80 text-lg leading-relaxed">
                AI analysis and recommended actions will appear here
              </p>
            </div>
            {result ? (
              <ClassificationResult result={result} />
            ) : (
              <div className="h-[400px] rounded-2xl border-2 border-dashed border-white/20 flex items-center justify-center bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md hover:border-white/30 transition-all duration-300">
                <div className="text-center space-y-4 text-white/60 p-8">
                  <div className="relative">
                    <Sparkles className="h-16 w-16 mx-auto opacity-20 animate-pulse" />
                    <div className="absolute inset-0 h-16 w-16 mx-auto blur-xl bg-white/20 animate-pulse"></div>
                  </div>
                  <p className="font-bold text-white/90 text-lg">No classification yet</p>
                  <p className="text-sm text-white/70">Submit a ticket to see AI-powered results</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Developer Mode */}
        <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={() => setDevMode(!devMode)}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-4 text-sm font-medium"
          >
            <span className="text-lg">{devMode ? '▼' : '▶'}</span>
            Developer Mode (JSON Test)
          </button>
          
          {devMode && (
            <div className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-white font-bold text-sm">Paste JSON Request:</label>
                  <button
                    onClick={() => {
                      setJsonInput('');
                      setJsonResponse('');
                      setResult(null);
                      toast.success('Cleared!');
                    }}
                    className="text-xs text-white/60 hover:text-white transition-colors flex items-center gap-1"
                  >
                    <span>🔄</span> Clear
                  </button>
                </div>
                <textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  placeholder={`{\n  "ticket": {\n    "channel": "email",\n    "severity": "high",\n    "summary": "API error..."\n  }\n}`}
                  className="w-full h-40 p-4 rounded-lg bg-black/20 text-white border border-white/20 font-mono text-sm resize-none focus:outline-none focus:border-white/40 transition-colors"
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={handleJsonSubmit}
                  disabled={!jsonInput || isLoading}
                  className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {isLoading ? 'Testing...' : 'Test Classification'}
                </button>
                <button
                  onClick={() => {
                    setJsonInput('');
                    setJsonResponse('');
                    setResult(null);
                  }}
                  className="px-6 py-2 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-all"
                >
                  Reset
                </button>
              </div>
              
              {jsonResponse && (
                <div className="space-y-2">
                  <label className="text-white font-bold text-sm">Response:</label>
                  <pre className="p-4 rounded-lg bg-black/30 text-green-400 border border-white/20 font-mono text-sm overflow-auto max-h-60">
                    {jsonResponse}
                  </pre>
                </div>
              )}
              
              <div className="pt-4 border-t border-white/10 space-y-2">
                <p className="text-white/70 text-xs font-bold">Example JSON:</p>
                <button
                  onClick={() => setJsonInput(`{
  "ticket": {
    "channel": "email",
    "severity": "high",
    "summary": "Payment API returning 500 errors for all transactions over $10,000. Database timeout after 30 seconds. Started after yesterday's deployment."
  }
}`)}
                  className="text-xs text-white/60 hover:text-white underline"
                >
                  Load Technical Issue Example
                </button>
                <span className="text-white/40 mx-2">|</span>
                <button
                  onClick={() => setJsonInput(`{
  "ticket": {
    "channel": "phone",
    "severity": "high",
    "summary": "Customer claims unauthorized transaction of $5,000. Requesting immediate reversal and investigation. Account shows transaction from known device but customer denies."
  }
}`)}
                  className="text-xs text-white/60 hover:text-white underline"
                >
                  Load Customer Issue Example
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
