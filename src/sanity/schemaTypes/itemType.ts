import { defineArrayMember, defineField, defineType } from "sanity";

export const itemType = defineType({
  name: "item",
  title: "Item",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "brand",
      title: "Brand",
      type: "reference",
      to: [{ type: "brand" }],
    }),
    defineField({ name: "priceBand", title: "Price Band", type: "string" }),
    defineField({ name: "verdict", title: "Verdict", type: "text", rows: 2 }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 4 }),
    defineField({
      name: "whyItMadeTheList",
      title: "Why It Made The List",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
  ],
});
