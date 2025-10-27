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
    <Card className="p-6 bg-white border border-gray-200 shadow-sm animate-in fade-in-50 slide-in-from-bottom-4 duration-300">
      <div className="space-y-5">
        {/* Decision Header */}
        <div className="flex items-start gap-4">
          <div 
            className="p-3 rounded-lg shrink-0 bg-gradient-to-br from-purple-100 to-pink-100"
          >
            {isAIPatch ? (
              <Code2 className="h-5 w-5 text-purple-700" />
            ) : (
              <Workflow className="h-5 w-5 text-purple-700" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Decision</h3>
              <Badge 
                className="font-medium text-white border-0 bg-gradient-to-r from-purple-600 to-pink-600"
              >
                {result.decision}
              </Badge>
            </div>
            <p className="text-gray-700 leading-relaxed text-sm">
              {result.reasoning}
            </p>
          </div>
        </div>

        {/* Action Checklist */}
        <div className="space-y-3 pt-4 border-t border-gray-200">
          <h4 className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-purple-600" />
            Action Checklist
          </h4>
          <ul className="space-y-2">
            {result.actionChecklist.map((item, index) => (
              <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-purple-50/50 to-pink-50/50 border border-purple-100/50">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <p className="text-gray-800 text-sm leading-relaxed flex-1">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
};
