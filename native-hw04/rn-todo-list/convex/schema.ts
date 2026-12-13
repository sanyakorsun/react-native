import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  todos: defineTable({
    text: v.string(),
    isCompleted: v.boolean(),
    createdAt: v.number(),
  })
    // Індекс "by_creation_time" вбудований у Convex (зарезервована назва),
    // тому оголошується лише індекс за статусом виконання.
    .index("by_completion", ["isCompleted"]),
});
