import { prisma } from "@/lib/prisma";
import BookmarkBrowser from "@/src/components/BookmarkBrowser";

export default async function BookmarkBrowserLoader() {
    const records = await prisma.bookmark.findMany({
        orderBy: {
            id: "asc",
        },
        include: {
            bookmarkTags: {
                include: {
                    tag: true,
                }
            }
        }
    });

    const bookmarks = records.map((record) => ({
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
    }))

    return <BookmarkBrowser bookmarks={bookmarks} />;
}