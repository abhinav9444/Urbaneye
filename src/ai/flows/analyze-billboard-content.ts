'use server';

/**
 * @fileOverview Analyzes the content of a billboard image to identify potential advertising regulation violations.
 *
 * - analyzeBillboardContent - A function that handles the billboard content analysis process.
 * - AnalyzeBillboardContentInput - The input type for the analyzeBillboardContent function.
 * - AnalyzeBillboardContentOutput - The return type for the analyzeBillboardContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeBillboardContentInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a billboard, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
});
export type AnalyzeBillboardContentInput = z.infer<typeof AnalyzeBillboardContentInputSchema>;

const AnalyzeBillboardContentOutputSchema = z.object({
  ocrText: z.string().describe('The text extracted from the billboard image using OCR.'),
  category: z.string().describe('The category of the advertisement content.'),
  violations: z.array(z.string()).describe('List of potential advertising regulation violations.'),
});
export type AnalyzeBillboardContentOutput = z.infer<typeof AnalyzeBillboardContentOutputSchema>;

export async function analyzeBillboardContent(
  input: AnalyzeBillboardContentInput
): Promise<AnalyzeBillboardContentOutput> {
  return analyzeBillboardContentFlow(input);
}

const analyzeBillboardContentPrompt = ai.definePrompt({
  name: 'analyzeBillboardContentPrompt',
  input: {schema: AnalyzeBillboardContentInputSchema},
  output: {schema: AnalyzeBillboardContentOutputSchema},
  prompt: `You are an expert in Indian advertising regulations, with deep knowledge of the Model Outdoor Advertising Policy 2016, The Indecent Representation of Women (Prohibition) Act, and other relevant municipal and national laws.

Your task is to analyze the provided billboard image and identify all potential violations based on a comprehensive set of criteria.

Your tasks are:
1.  Extract all visible text from the image using OCR.
2.  Categorize the advertisement (e.g., "Retail," "Real Estate," "Political," "Public Service," "Alcohol," "Tobacco").
3.  Based on the image and extracted text, meticulously list all specific violations from the categories below. If no violations are found, return an empty array for the violations field.

**Violation Checklist:**

**A. Content-Based Violations:**
*   **Obscene/Indecent Content:** Identify any content that is offensive, vulgar, sexually suggestive, or against public morality.
*   **Prohibited Products:** Flag advertisements for tobacco, liquor, or other products banned from public advertising.
*   **Misleading Information:** Note any seemingly false claims, superlative statements without proof, or deceptive content.
*   **Religious/Communal Conflict:** Identify content that could incite religious, communal, caste, or ethnic tension.
*   **Disrespect to National Symbols:** Check for improper or disrespectful use of the Indian National Flag or official emblems.
*   **Offensive to Specific Groups:** Flag content that is offensive or discriminatory towards any gender, ethnicity, or community.

**B. Placement & Location Violations:**
*   **Traffic Obstruction:** Assess if the billboard obstructs traffic signals, signs, or a driver's clear view of the road, especially at intersections, junctions, or curves.
*   **Prohibited Zones:** Note if the billboard appears to be placed within 100 meters of schools, hospitals, places of worship, or heritage sites.
*   **On Bridges/Flyovers:** State if the billboard is located on a bridge or flyover structure itself.
*   **Blocking Natural Features:** Identify if the billboard obstructs scenic views, trees, or natural landscapes.
*   **On Rooftops (if restricted):** Mention if the billboard is on a rooftop, as this is often restricted or requires special permission.

**C. Structural & Administrative Violations:**
*   **Missing License/QR Code:** Carefully inspect the image for a visible Municipal Corporation license number or a mandatory QR code. Its absence is a key violation.
*   **Oversized Appearance:** Based on surrounding objects (cars, buildings, people), comment if the billboard appears to exceed typical size regulations (e.g., larger than 3:1 aspect ratio or appearing excessively large for the location).
*   **Illumination Issues:** If it's a night shot, note any distracting, flashing, or overly bright lights that could dazzle drivers.
*   **Structural Disrepair:** Comment on any visible signs of damage, rust, or poor maintenance of the billboard structure.

Analyze the image now.

Image: {{media url=photoDataUri}}
`,
});

const analyzeBillboardContentFlow = ai.defineFlow(
  {
    name: 'analyzeBillboardContentFlow',
    inputSchema: AnalyzeBillboardContentInputSchema,
    outputSchema: AnalyzeBillboardContentOutputSchema,
  },
  async input => {
    const {output} = await analyzeBillboardContentPrompt(input);
    return output!;
  }
);
