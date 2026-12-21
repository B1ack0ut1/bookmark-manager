import type { Bookmark } from "@/src/types/bookmark";
import { setBookmarkFavorite, deleteBookmark } from "@/src/app/actions";
import Link from "next/link";

type BookmarkCardProps = Pick<Bookmark,
    "id" | "title" | "url" | "description" | "category" | "favorite" | "tags"
    >;

export default function BookmarkCard({
    id,
    title,
    url,
    description,
    category,
    favorite,
    tags
}: BookmarkCardProps) {
    return (
        <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-900">
                {title}
                <form action={setBookmarkFavorite}>
                    <input type="hidden" name="id" value={id} />
                    <input type="hidden" name="favorite" value={String(!favorite)} />
                    <button
                        type="submit"
                        className=" text-yellow-500"
                        aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
                    >
                        {favorite ? "★" : "☆"}
                    </button>
                </form>
                <form action={deleteBookmark} className="ml-auto">
                    <input type="hidden" name="id" value={id} />
                    <button
                        type="submit"
                        className="px-2 text-slate-500 hover:text-red-500"
                        aria-label="Delete bookmark"
                    >
                        ×
                    </button>
                </form>
            </h2>

            <p className="mt-2 text-slate-600">
                {description}
            </p>

            <p className="mt-2 text-sm text-slate-500">
                {category}
            </p>
            {tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                            {tag}
                        </span>
                    ))}
                    </div>
            )}
            <div>
                <a
                    href={url}
                    className="mt-3 inline-block text-blue-600 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit website
                </a>
                <Link
                    href={`/bookmarks/${id}/edit`}
                    className="ml-4 text-sm text-slate-400 hover:underline"
                >
                    Edit
                </Link>
            </div>
        </div>
    )
}