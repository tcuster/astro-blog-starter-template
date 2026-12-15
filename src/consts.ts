// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "Blog-in-Progress";
export const SITE_DESCRIPTION = "Welcome to Blog-in-Progress BiP!";

// Blog authors. A post names one with `author` in its front matter (the key below);
// posts without one are credited to DEFAULT_AUTHOR.
export const AUTHORS = {
	thomas: { name: "Thomas" },
	"yeon-seo-yeon": { name: "Yeon Seo-yeon" },
	"amamiya-amu": { name: "Amamiya Amu" },
} as const;

export type AuthorId = keyof typeof AUTHORS;
export const DEFAULT_AUTHOR: AuthorId = "thomas";
