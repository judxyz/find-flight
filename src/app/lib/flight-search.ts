import { z } from "zod"

export const FlightSearchSchema = z.object({
      tripType: z.enum(["one-way", "round-trip", "multi-city"]),
  legs: z.array(
    z.object({
      origin: z.string().trim().min(3),
      destination: z.string().trim().min(3),
      departureDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    }),
  ).min(1),
  passengers: z.number().int().min(1).max(9),
  currency: z.string().regex(/^[A-Z]{3}$/),

});

export type FlightSearch = z.infer<typeof FlightSearchSchema>;

// in the search api route use FlightSearchSchema.safeParse() on the request body and return a 400 response if it fails.