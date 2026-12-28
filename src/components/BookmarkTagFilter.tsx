type BookmarkTagFilterProps = {
    tags: string[];
    selectedTag: string;
    onTagChange: (value: string) => void;
}

export default function BookmarkTagFilter({
    tags,
    selectedTag,
    onTagChange,
}: BookmarkTagFilterProps) {
    return (
        <label
            className="mt-4 flex items-center gap-2 text-slate-700"
        >
            Filter by tag
            <span className="relative">
                <select
                    value={selectedTag}
                    onChange={(e) => onTagChange(e.target.value)}
                    className="cursor-pointer appearance-none rounded bg-slate-600 py-2 pl-3 pr-9 text-white forced-colors:appearance-auto"
                >
                    <option value="">All Tags</option>
                    {tags.map((tag) => (
                        <option key={tag} value={tag}>
                            {tag}
                        </option>
                    ))}
                </select>
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 size-2 -translate-y-2/3 rotate-45 border-r-2 border-b-2 border-white forced-colors:hidden"
                />
            </span>
        </label>
    )
}
