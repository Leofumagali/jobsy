import { z } from 'zod';

export const JobTypeEnum = z.enum(['full_time', 'part_time', 'contract', 'internship']);
export const WorkModeEnum = z.enum(['remote', 'hybrid', 'onsite']);
export const JobStatusEnum = z.enum(['active', 'archived']);

export const JobCreateSchema = z.object({
  title: z.string().min(5).max(80),
  company: z.string().min(2).max(60),
  location: z.string().min(2).max(60),
  workMode: WorkModeEnum,
  type: JobTypeEnum,
  salaryMin: z.number().int().positive().optional(),
  salaryMax: z.number().int().positive().optional(),
  tags: z.array(z.string().min(1)).default([]),
  description: z.string().min(20),
});

export const JobUpdateSchema = JobCreateSchema.partial().extend({
  status: JobStatusEnum.optional(),
});

export const JobSchema = JobCreateSchema.extend({
  id: z.string(),
  status: JobStatusEnum.default('active'),
  ownerId: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export type Job = z.infer<typeof JobSchema>;
export type JobCreate = z.infer<typeof JobCreateSchema>;
export type JobUpdate = z.infer<typeof JobUpdateSchema>;
