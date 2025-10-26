// This is an AI-powered tool that analyzes visitor browsing behavior and dynamically suggests relevant portfolio pieces to display.

'use server';

/**
 * @fileOverview AI-powered portfolio suggestions based on user browsing behavior.
 *
 * - suggestPortfolioPieces - A function that suggests portfolio pieces based on browsing history.
 * - PortfolioSuggestionsInput - The input type for the suggestPortfolioPieces function.
 * - PortfolioSuggestionsOutput - The output type for the suggestPortfolioPieces function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PortfolioSuggestionsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe(
      'A description of the users recent browsing history on the portfolio site.'
    ),
});
export type PortfolioSuggestionsInput = z.infer<typeof PortfolioSuggestionsInputSchema>;

const PortfolioSuggestionsOutputSchema = z.object({
  suggestedPieces: z
    .array(z.string())
    .describe(
      'A list of suggested portfolio pieces based on the users browsing history.'
    ),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the suggested portfolio pieces.'),
});
export type PortfolioSuggestionsOutput = z.infer<typeof PortfolioSuggestionsOutputSchema>;

export async function suggestPortfolioPieces(
  input: PortfolioSuggestionsInput
): Promise<PortfolioSuggestionsOutput> {
  return suggestPortfolioPiecesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'portfolioSuggestionsPrompt',
  input: {schema: PortfolioSuggestionsInputSchema},
  output: {schema: PortfolioSuggestionsOutputSchema},
  prompt: `You are an AI portfolio assistant. Your task is to analyze a user's browsing history and suggest relevant portfolio pieces to display.

Given the following browsing history:

{{browsingHistory}}

Suggest a list of portfolio pieces that would be most engaging to the user, providing your reasoning for each suggestion. Respond in JSON format.

Here is the format:
{
  "suggestedPieces": ["Piece 1", "Piece 2", "Piece 3"],
  "reasoning": "Explanation of why these pieces were suggested based on the browsing history."
}`,
});

const suggestPortfolioPiecesFlow = ai.defineFlow(
  {
    name: 'suggestPortfolioPiecesFlow',
    inputSchema: PortfolioSuggestionsInputSchema,
    outputSchema: PortfolioSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
