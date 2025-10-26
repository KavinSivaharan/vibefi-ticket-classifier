import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Code2, Workflow } from "lucide-react";

interface ClassificationResultProps {
  result: {
    decision: string;
    reasoning: string;
    actionChecklist: string[];
  };
}

export const ClassificationResult = ({ result }: ClassificationResultProps) => {
  const isAIPatch = result.decision.toLowerCase().includes("ai");
  
  return (
    <Card className="p-6 shadow-2xl bg-white/95 backdrop-blur-md border-white/20 animate-in fade-in-50 slide-in-from-bottom-4 duration-500 glass-card">
      <div className="space-y-6">
        {/* Decision Header */}
        <div className="flex items-start gap-4">
          <div 
            className="p-3 rounded-xl"
            style={{ background: isAIPatch ? 'linear-gradient(135deg, #D946C9 0%, #7C3AED 100%)' : 'linear-gradient(135deg, #7C3AED 0%, #D946C9 100%)' }}
          >
            {isAIPatch ? (
              <Code2 className="h-6 w-6 text-white" />
            ) : (
              <Workflow className="h-6 w-6 text-white" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold text-gray-900">Classification Decision</h3>
              <Badge 
                variant={isAIPatch ? "default" : "secondary"} 
                className="font-bold text-white border-0"
                style={{ background: 'linear-gradient(135deg, #D946C9 0%, #7C3AED 100%)' }}
              >
                {result.decision}
              </Badge>
            </div>
            <p className="text-gray-700 leading-relaxed font-medium">
              {result.reasoning}
            </p>
          </div>
        </div>

        {/* Action Checklist */}
        <div className="space-y-3 pt-4 border-t border-gray-200">
          <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" style={{ color: '#7C3AED' }} />
            Action Checklist
          </h4>
          <div className="p-5 rounded-lg bg-gradient-to-r from-pink-50 to-purple-50 border border-purple-100">
            <p className="text-gray-900 leading-relaxed font-medium text-base">
              {result.actionChecklist.join(' * ')}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};
