import { prisma } from "@/lib/prisma";
import type { Bookmark } from "../types/bookmark";
import BookmarkBrowser from "@/src/components/BookmarkBrowser";
import { bookmarkWithTags, toBookmark } from "@/lib/bookmark-mapper";
import { Prisma } from "@/generated/prisma/client";
import type { HomePageProps } from "@/src/app/page";

type BookmarkBrowserLoaderProps = {
    searchParams: HomePageProps["searchParams"],
}

export default async function BookmarkBrowserLoader({
    searchParams
}: BookmarkBrowserLoaderProps) {
    const params = await searchParams;

    const search = params.search ?? "";
    const favoritesOnly = params.favorites === "true";
    const selectedTag = params.tag ?? "";

    const where: Prisma.BookmarkWhereInput = {};

    const trimmedSearch = search.trim();

    if (trimmedSearch) {
        where.OR = [
            {
                title: {
                    contains: trimmedSearch,
                    mode: "insensitive",
                }
            },
            {
                description: {
                    contains: trimmedSearch,
                    mode: "insensitive",
                }
            }
        ]

    }

    if (favoritesOnly) {
        where.favorite = favoritesOnly;
    }

    if (selectedTag) {
        where.bookmarkTags = {
            some: {
                tag: {
                    name: selectedTag,
                }
            }
        };
    }

    const records = await prisma.bookmark.findMany({
        where,
        orderBy: {
            id: "asc",
        },
        include: bookmarkWithTags
    });

    const bookmarks : Bookmark[] = records.map(toBookmark);

    return <BookmarkBrowser bookmarks={bookmarks} />;
}