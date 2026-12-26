import { prisma } from "@/lib/prisma";
import type { Bookmark } from "../types/bookmark";
import BookmarkBrowser from "@/src/components/BookmarkBrowser";
import { toBookmark } from "@/lib/bookmark-mapper";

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

    const bookmarks : Bookmark[] = records.map(toBookmark);

    return <BookmarkBrowser bookmarks={bookmarks} />;
}