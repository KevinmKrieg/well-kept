import { defineField, defineType } from "sanity";

export const journalEntryType = defineType({
  name: "journalEntry",
  title: "Journal Entry",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "category", title: "Category Label", type: "string" }),
    defineField({ name: "readingTime", title: "Reading Time", type: "string" }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 4 }),
  ],
});
