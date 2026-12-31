import type { Prisma } from '@prisma/client';

interface StorySection {
  title?: string;
  content?: string;
  imageUrl?: string;
  caption?: string;
}

interface StoryContent {
  title?: string;
  subtitle?: string;
  summary?: string;
  introduction?: string;
  sections?: StorySection[];
  scenes?: StorySection[];
  conclusion?: string;
  interpretation?: string;
}

export function readStoryContent(content: Prisma.JsonValue): StoryContent {
  if (typeof content === 'string') {
    try {
      const parsed: Prisma.JsonValue = JSON.parse(content);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as StoryContent;
      }
    } catch {
      return { introduction: content };
    }
    return { introduction: content };
  }

  return content && typeof content === 'object' && !Array.isArray(content)
    ? (content as StoryContent)
    : {};
}
