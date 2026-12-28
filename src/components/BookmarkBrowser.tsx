"use client";

import type { Bookmark } from "@/src/types/bookmark";
import BookmarkSearch from "@/src/components/BookmarkSearch";
import BookmarkList from "./BookmarkList";
import FavoritesFilter from "./FavoritesFilter";
import { useState } from "react";
import BookmarkTagFilter from "./BookmarkTagFilter";

type BookmarkBrowserProps = {
    bookmarks: Bookmark[],
}

export default function BookmarkBrowser({
    bookmarks,
}: BookmarkBrowserProps) {
    const [search, setSearch] = useState("");
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
    const [selectedTag, setSelectedTag] = useState("");

    const normalizedSearch = search.trim().toLowerCase();

    const availableTags = [
        ...new Set(bookmarks.flatMap((bookmark) => bookmark.tags)),
    ].sort();

    const matchesSearch = (bookmark: Bookmark) => 
        bookmark.title.toLowerCase().includes(normalizedSearch) ||
        bookmark.description.toLowerCase().includes(normalizedSearch);

    const matchesFavoritesCondition= (bookmark: Bookmark) =>
        !showFavoritesOnly || bookmark.favorite;

    const matchesTag = (bookmark: Bookmark) =>
        !selectedTag || bookmark.tags.includes(selectedTag);

    const filteredBookmarks = bookmarks
        .filter(
            (bookmark) =>
                matchesSearch(bookmark)
                && matchesFavoritesCondition(bookmark)
                && matchesTag(bookmark)
        );

    return (
        <>
            <BookmarkSearch
                search={search}
                onSearchChange={setSearch}
             />

            <FavoritesFilter
                checked={showFavoritesOnly}
                onCheckedChange={setShowFavoritesOnly}
            />

            <BookmarkTagFilter
                tags={availableTags}
                selectedTag={selectedTag}
                onTagChange={setSelectedTag}
            />

            <BookmarkList filteredBookmarks={filteredBookmarks} />
        </>
    )
}
