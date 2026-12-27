import type { Prisma } from "@/generated/prisma/client";
import type { Bookmark } from "@/src/types/bookmark";

export const bookmarkWithTags = {
    bookmarkTags: {
        include: {
            tag: true,
        }
    }
} satisfies Prisma.BookmarkInclude;

type PrismaBookmark = Prisma.BookmarkGetPayload<{
    include: typeof bookmarkWithTags
}>;

export function toBookmark(record: PrismaBookmark): Bookmark {
    return {
        id: record.id,
        title: record.title,
        url: record.url,
        description: record.description,
        category: record.category,
        favorite: record.favorite,
        updatedAt: record.updatedAt,
        tags: record.bookmarkTags.map(
            (bookmarkTag) => bookmarkTag.tag.name
        ),
    };
}