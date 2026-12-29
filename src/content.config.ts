import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: z.object({
        order: z.number(),
        dimension: z.string(),
        title: z.string(),
        subtitle: z.string(),
        cardSummary: z.string(),
        image: z.string(),
        imageAlt: z.string(),
        imageMode: z.enum(["cover", "logo"]).default("cover"),
        externalUrl: z
            .object({
                href: z.string(),
                label: z.string(),
            })
            .optional(),
        relation: z
            .object({
                targetId: z.string(),
                label: z.string(),
            })
            .optional(),
        tags: z.array(z.string()),
        sections: z.object({
            presentacion: z.string(),
            contexto: z.string(),
            participacion: z.array(z.string()),
            desarrolloTitle: z.string(),
            desarrollo: z.array(z.string()),
            desarrolloNota: z.string().optional(),
            resultados: z.string(),
        }),
    }),
});

const blog = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: z.object({
        order: z.number(),
        title: z.string(),
        date: z.string(),
        category: z.string(),
        readTime: z.string(),
        preview: z.string(),
    }),
});

export const collections = { projects, blog };
