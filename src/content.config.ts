import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { AUTHORS, DEFAULT_AUTHOR, type AuthorId } from "./consts";

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		// Key into AUTHORS in src/consts.ts
		author: z
			.enum(Object.keys(AUTHORS) as [AuthorId, ...AuthorId[]])
			.default(DEFAULT_AUTHOR),
	}),
});

export const collections = { blog };
