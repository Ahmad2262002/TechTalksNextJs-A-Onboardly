import { z } from 'zod';

// Experience types and time periods
export const experienceTypes = [
    'Struggle',
    'Warning',
    'Tip',
    'Expectation vs Reality',
] as const;

export const timePeriods = ['Week 1', 'Month 1', 'Month 3'] as const;

// Create Experience Schema
export const createExperienceSchema = z
    .object({
        title: z
            .string()
            .min(5, 'Title must be at least 5 characters')
            .max(120, 'Title must not exceed 120 characters')
            .trim(),

        type: z.enum(experienceTypes, {
            message: 'Invalid experience type',
        }),

        companyId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/, 'Invalid company ID'),

        timePeriod: z.enum(timePeriods, {
            message: 'Invalid time period',
        }),

        content: z
            .string()
            .min(10, 'Content must be at least 10 characters')
            .trim(),

        expectation: z.string().trim().optional(),

        tags: z
            .array(z.string().trim())
            .max(10, 'Maximum 10 tags allowed')
            .default([]),

        isAnonymous: z.boolean().default(false),
    })
    .refine(
        (data) => {
            // If type is "Expectation vs Reality", expectation field is required
            if (data.type === 'Expectation vs Reality') {
                return !!data.expectation && data.expectation.length >= 10;
            }
            return true;
        },
        {
            message:
                'Expectation field is required and must be at least 10 characters for "Expectation vs Reality" type',
            path: ['expectation'],
        }
    );

// Update Experience Schema (partial updates allowed)
export const updateExperienceSchema = z
    .object({
        title: z
            .string()
            .min(5, 'Title must be at least 5 characters')
            .max(120, 'Title must not exceed 120 characters')
            .trim()
            .optional(),

        type: z.enum(experienceTypes).optional(),

        timePeriod: z.enum(timePeriods).optional(),

        content: z
            .string()
            .min(10, 'Content must be at least 10 characters')
            .trim()
            .optional(),

        expectation: z.string().trim().optional(),

        tags: z
            .array(z.string().trim())
            .max(10, 'Maximum 10 tags allowed')
            .optional(),

        isAnonymous: z.boolean().optional(),
    })
    .refine(
        (data) => {
            // If type is being updated to "Expectation vs Reality", expectation must be provided
            if (data.type === 'Expectation vs Reality' && data.expectation !== undefined) {
                return data.expectation.length >= 10;
            }
            return true;
        },
        {
            message: 'Expectation must be at least 10 characters for "Expectation vs Reality" type',
            path: ['expectation'],
        }
    );

// Query Parameters Schema for GET /api/experience
export const experienceQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
    sort: z.enum(['newest', 'helpful']).default('newest'),
    userId: z.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
    companyId: z.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
    type: z.enum(experienceTypes).optional(),
    timePeriod: z.enum(timePeriods).optional(),
});

// Type exports for TypeScript
export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
export type ExperienceQueryParams = z.infer<typeof experienceQuerySchema>;
