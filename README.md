# VibeFI AI Banking Support Ticket Classifier

**Author:** Kavin Sivaharan  
**Challenge:** VibeFI AI Engineering - Step 2

## What This Does

This is a ticket classifier for banking support issues. It takes in a ticket (channel, severity, description) and decides whether it needs:
- **AI Code Patch** - automated code fix for technical bugs
- **Vibe-Coded Workflow** - human-led troubleshooting for customer issues

Then it spits out the decision, explains why, and gives you a checklist of next steps.

## How It Works

The flow is pretty straightforward:

1. User fills out a form with ticket details
2. Frontend sends it to a Supabase edge function
3. Edge function calls Gemini 2.5 Flash via OpenRouter
4. AI analyzes the ticket and makes a decision
5. Response gets parsed and sent back to the frontend
6. User sees the classification, reasoning, and action items

## The Stack

- **Frontend**: React + TypeScript + Tailwind + shadcn/ui
- **Backend**: Supabase Edge Functions (Deno)
- **AI**: Google Gemini 2.5 Flash through OpenRouter
- **Hosting**: Supabase

## API Usage

### Endpoint
```
POST https://cupgwbjmnzftuifugghj.supabase.co/functions/v1/classify-ticket
```

### Request
```json
{
  "ticket": {
    "channel": "email",
    "severity": "high",
    "summary": "Payment API throwing 500 errors..."
  }
}
```

Fields:
- `channel`: email, chat, phone, social, or portal
- `severity`: low, medium, high, or critical
- `summary`: what's actually wrong

### Response
```json
{
  "decision": "AI Code Patch",
  "reasoning": "This is a technical system error...",
  "actionChecklist": [
    "Revert yesterday's deployment",
    "Check payment processor logs",
    "Add error handling",
    "Monitor database metrics",
    "Run regression tests"
  ]
}
```

## Classification Rules

The AI decides based on these criteria:

**AI Code Patch** = technical stuff that needs code fixes
- System errors, bugs, crashes
- API failures
- Database issues
- Security vulnerabilities

**Vibe-Coded Workflow** = human stuff that needs judgment
- Customer disputes
- Account inquiries
- Policy questions
- Compliance matters

## Setup

### What You Need
- OpenRouter API key (free tier works fine)
- Supabase account

### Getting It Running

1. **Get an OpenRouter key**
   - Sign up at openrouter.ai
   - Grab your API key from the dashboard

2. **Configure Supabase**
   ```bash
   supabase secrets set AI_API_KEY=<your-key-here>
   supabase functions deploy classify-ticket
   ```

3. **Run locally**
   ```bash
   git clone <your-repo>
   cd vibefi-ticket-classifier
   npm install
   npm run dev
   ```

The frontend will hit your deployed Supabase function, so make sure that's set up first.

## Design Choices

**Why Gemini 2.5 Flash?**  
Fast, cheap, and smart enough for classification. Didn't need the full Pro model for this.

**Why OpenRouter?**  
One API for multiple AI providers. Makes it easy to swap models later if needed.

**Parsing Strategy**  
Using regex to pull out the decision/reasoning/checklist from the AI response. Not as strict as JSON parsing, but more forgiving if the AI formats things slightly differently. If parsing totally fails, there's a fallback to generic action items.

**Error Handling**  
Basic try-catch for now. Could add retry logic and circuit breakers later if this were production.

## Testing Examples

Try these in the app to see it work:

**Technical Issue (should pick AI Code Patch):**
```
Channel: Email
Severity: High
Summary: Payment API returns 500 errors for transactions over $10k. 
Database timeout after 30s. Started after yesterday's deployment.
```

**Customer Issue (should pick Vibe-Coded Workflow):**
```
Channel: Phone
Severity: Medium
Summary: Customer disputes unauthorized $5,000 transaction. Wants 
immediate reversal. Transaction from known device but customer denies it.
```

## Validation Notes

Before shipping this for real, you'd want to:
- Test with 50+ diverse tickets to check accuracy
- Make sure response times stay under 3 seconds
- Monitor for any AI hallucinations
- Check that action items are actually useful
- Set up logging for failed classifications

See VALIDATION.md for the full testing checklist.

## Known Limitations

- AI responses can vary slightly for the same ticket
- Regex parsing could break if AI changes format drastically
- No caching - every request hits the AI
- Rate limits from OpenRouter apply

## Future Ideas

If I had more time:
- Add confidence scores to decisions
- Support batch processing for multiple tickets
- Cache common tickets to save API calls
- Store results to fine-tune the model later

## AI Assistance

I used AI tools (Cursor) throughout development to:
- Generate test case scenarios for validating the classifier
- Refine the system prompt for better classification accuracy
- Add detailed code documentation and comments
- Brainstorm error handling approaches


The core classification logic and prompt design are mine though.

