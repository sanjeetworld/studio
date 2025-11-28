'use server';

/**
 * @fileOverview This file implements the personalized event suggestions flow.
 *
 * It takes a student's skills and interests as input and returns a list of event suggestions.
 *
 * - personalizedEventSuggestions - A function that handles the event suggestion process.
 * - PersonalizedEventSuggestionsInput - The input type for the personalizedEventSuggestions function.
 * - PersonalizedEventSuggestionsOutput - The return type for the personalizedEventSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedEventSuggestionsInputSchema = z.object({
  skills: z.array(z.string()).describe('List of student skills.'),
  interests: z.array(z.string()).describe('List of student interests.'),
  events: z.array(z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    time: z.string(),
    venue: z.string(),
    organizedBy: z.string(),
    seatsLeft: z.number(),
    totalSeats: z.number(),
  })).describe('List of available events.'),
});
export type PersonalizedEventSuggestionsInput = z.infer<
  typeof PersonalizedEventSuggestionsInputSchema
>;

const PersonalizedEventSuggestionsOutputSchema = z.array(z.object({
  title: z.string(),
  description: z.string(),
  date: z.string(),
  time: z.string(),
  venue: z.string(),
  organizedBy: z.string(),
  seatsLeft: z.number(),
  totalSeats: z.number(),
  relevanceScore: z.number().describe('A score indicating how relevant the event is to the student (0-1).'),
})).describe('List of personalized event suggestions.');
export type PersonalizedEventSuggestionsOutput = z.infer<
  typeof PersonalizedEventSuggestionsOutputSchema
>;

export async function personalizedEventSuggestions(
  input: PersonalizedEventSuggestionsInput
): Promise<PersonalizedEventSuggestionsOutput> {
  return personalizedEventSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedEventSuggestionsPrompt',
  input: {schema: PersonalizedEventSuggestionsInputSchema},
  output: {schema: PersonalizedEventSuggestionsOutputSchema},
  prompt: `You are an AI assistant that suggests events to students based on their skills and interests.

You are given a list of the student's skills, interests, and a list of available events.

Your task is to generate a list of events that are most relevant to the student.
For each event, calculate a relevance score between 0 and 1 based on how well the event matches the student's skills and interests.

Skills: {{skills}}
Interests: {{interests}}

Available Events:
{{#each events}}
Title: {{this.title}}
Description: {{this.description}}
Date: {{this.date}}
Time: {{this.time}}
Venue: {{this.venue}}
Organized By: {{this.organizedBy}}
Seats Left: {{this.seatsLeft}}
Total Seats: {{this.totalSeats}}
{{/each}}

Output the events with the relevance score for each event.
Ensure that the relevance score is between 0 and 1.
`,
});

const personalizedEventSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedEventSuggestionsFlow',
    inputSchema: PersonalizedEventSuggestionsInputSchema,
    outputSchema: PersonalizedEventSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
