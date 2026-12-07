// packages/schema/siteSettings.ts
import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "phone",
      title: "Primary Phone Number (Legacy)",
      type: "string",
    }),
    defineField({
      name: "phones",
      title: "Contact Phones",
      type: "array",
      of: [
        defineField({
          name: "phoneEntry",
          title: "Phone Entry",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Name / Label",
              description: "e.g. Ali, Mehmet, Veli",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "number",
              title: "Phone Number",
              description:
                "Display format, e.g. 0533 333 33 33 or 0250 222 22 22",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "number",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "platform", type: "string", title: "Platform" },
            { name: "url", type: "url", title: "URL" },
          ],
        },
      ],
    }),
  ],
});
