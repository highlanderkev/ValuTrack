'use server';

/**
 * @fileOverview Provides AI-driven analysis of in-game currency values, offering recommendations and warnings based on user-defined thresholds.
 *
 * - currencyValueAnalysis - Analyzes currency values and provides insights based on thresholds.
 * - CurrencyValueAnalysisInput - Input type for the currencyValueAnalysis function.
 * - CurrencyValueAnalysisOutput - Return type for the currencyValueAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CurrencyValueAnalysisInputSchema = z.object({
  gameName: z.string().describe('The name of the game.'),
  currencyName: z.string().describe('The name of the in-game currency.'),
  purchasePrice: z.number().describe('The real-world price of a currency pack.'),
  unitCost: z.number().describe('The real-world cost per unit of in-game currency.'),
  dateAdded: z.string().describe('The date the data was added (ISO format).'),
  currencyMinimumThreshold: z.number().optional().describe('The minimum threshold for the currency value.'),
  currencyMaximumThreshold: z.number().optional().describe('The maximum threshold for the currency value.'),
  timeIntervalDays: z.number().optional().describe('The time interval in days to consider for analysis.'),
});

export type CurrencyValueAnalysisInput = z.infer<typeof CurrencyValueAnalysisInputSchema>;

const CurrencyValueAnalysisOutputSchema = z.object({
  analysisResult: z.string().describe('AI-driven analysis of currency values, including recommendations or warnings.'),
});

export type CurrencyValueAnalysisOutput = z.infer<typeof CurrencyValueAnalysisOutputSchema>;

export async function currencyValueAnalysis(input: CurrencyValueAnalysisInput): Promise<CurrencyValueAnalysisOutput> {
  return currencyValueAnalysisFlow(input);
}

const currencyValueAnalysisPrompt = ai.definePrompt({
  name: 'currencyValueAnalysisPrompt',
  input: {schema: CurrencyValueAnalysisInputSchema},
  output: {schema: CurrencyValueAnalysisOutputSchema},
  prompt: `You are an expert in-game currency analyst, providing insights based on provided data and user-defined thresholds.

  Analyze the real-world value of {{currencyName}} in {{gameName}}, considering purchase price, unit cost, and date added.

  {% if currencyMinimumThreshold and currencyMaximumThreshold %}
    Provide recommendations and warnings if the currency value goes above {{currencyMaximumThreshold}} or below {{currencyMinimumThreshold}} within the time interval of {{timeIntervalDays}} days.
  {% elif currencyMinimumThreshold %}
    Provide recommendations and warnings if the currency value goes below {{currencyMinimumThreshold}} within the time interval of {{timeIntervalDays}} days.
  {% elif currencyMaximumThreshold %}
    Provide recommendations and warnings if the currency value goes above {{currencyMaximumThreshold}} within the time interval of {{timeIntervalDays}} days.
  {% else %}
    No thresholds defined. Provide a general analysis of the currency value based on the available data.
  {% endif %}

  Game Name: {{gameName}}
  Currency Name: {{currencyName}}
  Purchase Price: {{purchasePrice}}
  Unit Cost: {{unitCost}}
  Date Added: {{dateAdded}}
  Minimum Threshold: {{currencyMinimumThreshold}}
  Maximum Threshold: {{currencyMaximumThreshold}}
  Time Interval (Days): {{timeIntervalDays}}

  Analysis Result:`, // Keep this single-line for Handlebars.
});

const currencyValueAnalysisFlow = ai.defineFlow(
  {
    name: 'currencyValueAnalysisFlow',
    inputSchema: CurrencyValueAnalysisInputSchema,
    outputSchema: CurrencyValueAnalysisOutputSchema,
  },
  async input => {
    const {output} = await currencyValueAnalysisPrompt(input);
    return output!;
  }
);
