import type { EditBookmarkPageProps } from "./page";
import type { Bookmark } from "@/src/types/bookmark";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import EditBookmarkForm from "./EditBookmarkForm";

export default async function EditBookmarkLoader({ params }: EditBookmarkPageProps) {
    const { id: rawId } = await params;
    const id = Number(rawId);

    if (!/^[1-9]\d*$/.test(rawId) || id > 2_147_483_647) {
        notFound();
    }

    const record = await prisma.bookmark.findUnique({
        where: { id },
        include: {
            bookmarkTags: {
                include: {
                    tag: true,
                }
            }
        }
    })

    if (!record) {
        notFound();
    }

    const bookmark : Bookmark = {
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

    return (
        <EditBookmarkForm
            key={`${bookmark.id}-${bookmark.updatedAt.toISOString()}`}
            bookmark={bookmark}     
        />
    )
}