import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    // One Markdown file per project: content/projects/<slug>.md -> /projects/<slug>
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        // `title` and `description` (the one-line summary on the home page) are built in.
        tech: z.string(),
        /** Position in the list on the home page, lowest first. */
        order: z.number(),
        collaborators: z.string().optional(),
        /** Thumbnail on the home page and the large image at the top of the project page. */
        image: z.object({ src: z.string(), caption: z.string() }).optional(),
        /** Links under the title, e.g. the code or a live site. */
        links: z.array(z.object({ label: z.string(), href: z.string() })).default([])
      })
    }),

    // One YAML file per publication.
    publications: defineCollection({
      type: 'data',
      source: 'publications/*.yml',
      schema: z.object({
        title: z.string(),
        authors: z.array(z.string()),
        venue: z.string(),
        link: z.string(),
        /** Position in the list, lowest first. */
        order: z.number()
      })
    })
  }
})
