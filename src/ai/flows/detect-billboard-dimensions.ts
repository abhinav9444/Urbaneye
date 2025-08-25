'use server';
/**
 * @fileOverview An AI agent that detects billboard dimensions and geolocation from images.
 *
 * - detectBillboardDimensions - A function that handles the billboard dimension and geolocation detection process.
 * - DetectBillboardDimensionsInput - The input type for the detectBillboardDimensions function.
 * - DetectBillboardDimensionsOutput - The return type for the detectBillboardDimensions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectBillboardDimensionsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a billboard, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectBillboardDimensionsInput = z.infer<typeof DetectBillboardDimensionsInputSchema>;

const DetectBillboardDimensionsOutputSchema = z.object({
  dimensions: z.object({
    width: z.number().describe('The width of the billboard in meters.'),
    height: z.number().describe('The height of the billboard in meters.'),
  }).describe('The dimensions of the billboard.'),
  geolocation: z.object({
    latitude: z.number().describe('The latitude of the billboard.'),
    longitude: z.number().describe('The longitude of the billboard.'),
  }).describe('The geolocation of the billboard.'),
});
export type DetectBillboardDimensionsOutput = z.infer<typeof DetectBillboardDimensionsOutputSchema>;

export async function detectBillboardDimensions(input: DetectBillboardDimensionsInput): Promise<DetectBillboardDimensionsOutput> {
  return detectBillboardDimensionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectBillboardDimensionsPrompt',
  input: {schema: DetectBillboardDimensionsInputSchema},
  output: {schema: DetectBillboardDimensionsOutputSchema},
  prompt: `You are an expert in analyzing images to detect billboard dimensions and geolocation.

  Analyze the following image to detect the billboard's dimensions (width and height in meters) and its geolocation (latitude and longitude).

  Image: {{media url=photoDataUri}}
  
  Return the dimensions and geolocation in JSON format.`,
});

const detectBillboardDimensionsFlow = ai.defineFlow(
  {
    name: 'detectBillboardDimensionsFlow',
    inputSchema: DetectBillboardDimensionsInputSchema,
    outputSchema: DetectBillboardDimensionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
