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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Vibrant Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.25),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(236,72,153,0.2),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-purple-500/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">VibeFI AI</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/30 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-purple-300" />
            <span className="text-sm font-medium text-purple-200">AI-Powered Classification</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight px-4">
            Banking Support <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Ticket Classifier</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-4">
            Intelligent ticket analysis with AI-generated action plans and recommendations
          </p>
          <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
            <span>Powered by Gemini 2.5 Flash</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Column - Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-white">Submit Ticket</h2>
              <p className="text-gray-300">
                Enter ticket details for AI-powered classification
              </p>
            </div>
            <TicketForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          {/* Right Column - Results */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-white">Classification Results</h2>
              <p className="text-gray-300">
                AI analysis and recommended actions
              </p>
            </div>
            {result ? (
              <ClassificationResult result={result} />
            ) : (
              <div className="min-h-[400px] rounded-2xl border-2 border-dashed border-purple-500/30 flex items-center justify-center bg-slate-800/50 backdrop-blur-sm hover:border-purple-400/50 transition-all duration-300">
                <div className="text-center space-y-3 p-8">
                  <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-400/30">
                    <Sparkles className="h-8 w-8 text-purple-300" />
                  </div>
                  <p className="font-semibold text-white">No classification yet</p>
                  <p className="text-sm text-gray-400">Submit a ticket to see results</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Developer Mode */}
        <div className="mt-8 sm:mt-12">
          <button
            onClick={() => setDevMode(!devMode)}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-4 text-sm font-medium"
          >
            <span className="text-lg">{devMode ? '▼' : '▶'}</span>
            Developer Mode (JSON Test)
          </button>
          
          {devMode && (
            <div className="p-6 rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-purple-500/30 shadow-lg space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-white font-semibold text-sm">Paste JSON Request:</label>
                  <button
                    onClick={() => {
                      setJsonInput('');
                      setJsonResponse('');
                      setResult(null);
                      toast.success('Cleared!');
                    }}
                    className="text-xs text-gray-400 hover:text-white transition-colors flex items-center gap-1"
                  >
                    <span>🔄</span> Clear
                  </button>
                </div>
                <textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  placeholder={`{\n  "ticket": {\n    "channel": "email",\n    "severity": "high",\n    "summary": "API error..."\n  }\n}`}
                  className="w-full h-40 p-4 rounded-lg bg-slate-900/80 text-white border border-purple-500/30 placeholder:text-gray-500 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={handleJsonSubmit}
                  disabled={!jsonInput || isLoading}
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Testing...' : 'Test Classification'}
                </button>
                <button
                  onClick={() => {
                    setJsonInput('');
                    setJsonResponse('');
                    setResult(null);
                  }}
                  className="px-6 py-2 bg-slate-700 text-gray-200 font-medium rounded-lg hover:bg-slate-600 transition-all"
                >
                  Reset
                </button>
              </div>
              
              {jsonResponse && (
                <div className="space-y-2">
                  <label className="text-white font-semibold text-sm">Response:</label>
                  <pre className="p-4 rounded-lg bg-black/50 text-green-400 border border-purple-500/30 font-mono text-sm overflow-auto max-h-60">
                    {jsonResponse}
                  </pre>
                </div>
              )}
              
              <div className="pt-4 border-t border-purple-500/20 space-y-2">
                <p className="text-gray-300 text-xs font-medium">Example JSON:</p>
                <button
                  onClick={() => setJsonInput(`{
  "ticket": {
    "channel": "email",
    "severity": "high",
    "summary": "Payment API returning 500 errors for all transactions over $10,000. Database timeout after 30 seconds. Started after yesterday's deployment."
  }
}`)}
                  className="text-xs text-purple-400 hover:text-purple-300 underline"
                >
                  Load Technical Issue Example
                </button>
                <span className="text-gray-600 mx-2">|</span>
                <button
                  onClick={() => setJsonInput(`{
  "ticket": {
    "channel": "phone",
    "severity": "high",
    "summary": "Customer claims unauthorized transaction of $5,000. Requesting immediate reversal and investigation. Account shows transaction from known device but customer denies."
  }
}`)}
                  className="text-xs text-purple-400 hover:text-purple-300 underline"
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
