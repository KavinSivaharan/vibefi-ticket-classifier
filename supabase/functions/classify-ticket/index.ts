import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests for browser compatibility
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { ticket } = await req.json();
    const AI_API_KEY = Deno.env.get('AI_API_KEY');

    if (!AI_API_KEY) {
      throw new Error('AI_API_KEY not configured');
    }

    console.log('Classifying ticket:', { channel: ticket.channel, severity: ticket.severity });

    /**
     * PROMPT ENGINEERING STRATEGY
     * 
     * This system prompt is designed to guide the AI through a binary classification task
     * while ensuring it provides actionable, context-aware responses.
     * 
     * Key design decisions:
     * 1. Clear role definition: Establishes AI as an "expert banking support ticket classifier"
     *    to prime it for domain-specific analysis
     * 
     * 2. Binary decision framework: Simplifies the classification to two clear categories,
     *    reducing ambiguity and improving consistency
     * 
     * 3. Explicit criteria: Provides concrete examples for each category to minimize
     *    edge cases and improve classification accuracy
     * 
     * 4. Action-oriented output: Requires a practical checklist to ensure the AI's
     *    response is immediately useful for support teams
     * 
     * 5. Structured format: Enforces consistent output format for reliable parsing
     */
    const systemPrompt = `You are an expert banking support ticket classifier for VibeFI AI. Your role is to analyze support tickets and determine the appropriate remediation approach.

Classification Rules:
1. AI Code Patch - Choose when:
   - Technical system errors, bugs, or crashes
   - API failures or integration issues
   - Database or transaction processing errors
   - Automated processes that can be fixed programmatically
   - Security vulnerabilities requiring code-level fixes

2. Vibe-Coded Workflow - Choose when:
   - Customer account inquiries or disputes
   - Policy clarifications or exceptions needed
   - Complex multi-step troubleshooting required
   - Human judgment or empathy essential
   - Regulatory compliance or legal matters

Analyze the ticket metadata (channel, severity) and summary to make your decision.
Provide clear reasoning and a practical 3-5 step action checklist.`;

    /**
     * USER PROMPT CONSTRUCTION
     * 
     * Provides the AI with the actual ticket data and explicit formatting requirements.
     * The structured format ensures consistent parsing on the backend.
     */
    const userPrompt = `Classify this banking support ticket:

Channel: ${ticket.channel}
Severity: ${ticket.severity}
Summary: ${ticket.summary}

Respond with:
1. Decision: Either "AI Code Patch" or "Vibe-Coded Workflow"
2. Reasoning: 2-3 sentences explaining why
3. Action Checklist: Provide 4-6 specific action steps, separated by asterisks (*). Each step should be a clear, complete action in 10-15 words. Use plain text only, no bold formatting or special characters.
   Example format: * Step one description * Step two description * Step three description`;

    /**
     * AI INTEGRATION
     * 
     * Integrates with AI service for intelligent ticket classification.
     * 
     * Model selection rationale:
     * - gemini-2.5-flash: Balanced speed, cost, and reasoning quality
     * - Temperature 0.7: Consistent yet contextually aware responses
     * 
     * Using OpenRouter as the AI gateway to access Gemini models.
     * OpenRouter provides a unified API for multiple AI providers.
     */
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    console.log('AI Response:', aiResponse);

    /**
     * RESPONSE PARSING LOGIC
     * 
     * Uses regex to extract structured data from the AI's text response.
     * This approach provides flexibility while maintaining structure:
     * 
     * - Resilient to minor formatting variations
     * - Falls back to sensible defaults if parsing fails
     * - Handles both numbered and bulleted lists
     * 
     * Trade-off: More robust than strict JSON parsing but requires
     * careful regex patterns to handle edge cases.
     */
    const decisionMatch = aiResponse.match(/Decision:\s*(.+?)(?:\n|$)/i);
    const reasoningMatch = aiResponse.match(/Reasoning:\s*(.+?)(?:\n\n|\nAction|$)/is);
    const checklistMatch = aiResponse.match(/Action Checklist:(.+?)$/is);

    let actionChecklist: string[] = [];
    if (checklistMatch) {
      // Split by asterisk with optional whitespace/newlines around it
      const checklistText = checklistMatch[1];
      
      actionChecklist = checklistText
        .split(/\s*\*\s*/) // Split by asterisk with any surrounding whitespace (including newlines)
        .map((item: string) => item.trim())
        .map((item: string) => {
          // Remove any leading numbers, bullets, or dashes
          // Remove markdown bold syntax
          // Remove any remaining asterisks
          return item.replace(/^\d+\.\s*/, '')
                     .replace(/^[•\-]\s*/, '')
                     .replace(/\*+/g, '') // Remove all asterisks
                     .replace(/\s+/g, ' ') // Normalize whitespace
                     .trim();
        })
        .filter((item: string) => item.length > 20) // Only keep substantial actions
        .slice(0, 6); // Allow up to 6 items
    }

    /**
     * FALLBACK STRATEGY
     * 
     * If regex parsing fails, provide sensible defaults rather than failing.
     * This ensures the service remains available even if AI response format varies.
     * 
     * In production, parsing failures should be logged and monitored to
     * identify potential prompt improvements.
     */
    const result = {
      decision: decisionMatch ? decisionMatch[1].trim() : 'AI Code Patch',
      reasoning: reasoningMatch ? reasoningMatch[1].trim() : 'Unable to parse reasoning',
      actionChecklist: actionChecklist.length > 0 ? actionChecklist : [
        'Review ticket details and system logs',
        'Identify root cause of the issue',
        'Implement appropriate solution',
        'Test and validate the fix',
        'Document the resolution'
      ]
    };

    console.log('Structured result:', result);

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Classification error:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error',
        details: 'Failed to classify ticket'
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
