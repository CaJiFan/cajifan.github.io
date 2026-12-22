import { z, defineCollection } from "astro:content";

const publicationsSchema = z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    heroImage: z.string().optional(),   // thumbnail, served from /public
    badge: z.string().optional(),       // e.g. "Oral", "Best Paper Finalist"
    tags: z.array(z.string()).optional(),

    authors: z.string().optional(),     // "J. Doe, A. Smith"
    venue: z.string().optional(),       // "CoRL 2026", "arXiv preprint 2026"
    preprint: z.boolean().default(false),
    url: z.string().optional(),         // main paper link
    pdf: z.string().optional(),         // self-hosted PDF in /public (helps Google Scholar find it)
    arxiv: z.string().optional(),
    code: z.string().optional(),
    video: z.string().optional(),
    project: z.string().optional(),
});

export type PublicationsSchema = z.infer<typeof publicationsSchema>;

export const collections = {
    publications: defineCollection({ schema: publicationsSchema }),
};
