"use client";

import { createBookmark } from "@/src/app/actions";
import { useActionState } from "react";

export default function BookmarkForm() {
    const [state, formAction] = useActionState(createBookmark, {
        fieldErrors: {},
        submitted: null,
    })

    const submittedTitle = state.submitted?.get("title");
    const submittedUrl = state.submitted?.get("url");
    const submittedDescription = state.submitted?.get("description");
    const submittedCategory = state.submitted?.get("category");
    const submittedTags = state.submitted?.get("tags");

    return (
        <form action={formAction} className="mt-6 grid max-w-lg gap-3">
            <h2 className="text-xl font-semibold text-slate-900">
                Add a bookmark
            </h2>

            <label className="grid gap-1 text-slate-900">
                Title
                <input 
                    type="text" 
                    name="title" 
                    className="rounded border border-slate-200 bg-white p-2" 
                    defaultValue={
                        typeof submittedTitle === "string"
                        ? submittedTitle
                        : ""
                    }
                    aria-invalid={Boolean(state.fieldErrors.title)}
                    aria-describedby={
                        state.fieldErrors.title 
                        ? "bookmark-title-error"
                        : undefined
                    }
                    required 
                />
            </label>
                {state.fieldErrors.title && (
                    <p
                        id="bookmark-title-error"
                        className="text-red-600"
                        role="alert"
                    >
                        {state.fieldErrors.title}
                    </p>
                )}
            <label className="grid gap-1 text-slate-900">
                URL
                <input
                    name="url"
                    type="url"
                    className="rounded border border-slate-200 bg-white p-2"
                    defaultValue= {
                        typeof submittedUrl === "string"
                        ? submittedUrl
                        : ""
                    }
                    aria-invalid={Boolean(state.fieldErrors.url)}
                    aria-describedby={
                        state.fieldErrors.url
                        ? "bookmark-url-error"
                        : undefined
                    }
                    required
                />
            </label>
                {state.fieldErrors.url && (
                    <p
                        id="bookmark-url-error"
                        className="text-red-600"
                        role="alert"
                    >
                        {state.fieldErrors.url}
                    </p>
                )}
            <label className="grid gap-1 text-slate-900">
                Description
                <textarea
                    name="description"
                    className="rounded border border-slate-200 bg-white p-2"
                    defaultValue={
                        typeof submittedDescription === "string"
                        ? submittedDescription
                        : ""
                    }
                    aria-invalid={Boolean(state.fieldErrors.description)}
                    aria-describedby={
                        state.fieldErrors.description
                        ? "bookmark-description-error"
                        : undefined
                    }
                    required
                />
            </label>
                {state.fieldErrors.description && (
                    <p
                        id="bookmark-description-error"
                        className="text-red-600"
                        role="alert"
                    >
                        {state.fieldErrors.description}
                    </p>
                )}
            <label className="grid gap-1 text-slate-900">
                Category
                <input
                    name="category"
                    className="rounded border border-slate-200 bg-white p-2"
                    defaultValue={
                        typeof submittedCategory === "string"
                        ? submittedCategory
                        : ""
                    }
                    aria-invalid={Boolean(state.fieldErrors.category)}
                    aria-describedby={
                        state.fieldErrors.category
                        ? "bookmark-category-error"
                        : undefined
                    }
                    required
                />
            </label>
                {state.fieldErrors.category && (
                    <p
                        id="bookmark-category-error"
                        className="text-red-600"
                        role="alert"
                    >
                        {state.fieldErrors.category}
                    </p>
                )}
            <label className="grid gap-1 text-slate-900">
                Tags
                <input
                    name="tags"
                    className="rounded border border-slate-200 bg-white p-2"
                    defaultValue={
                        typeof submittedTags === "string"
                        ? submittedTags
                        : ""
                    }
                    placeholder="React, Typescript, Documentation"
                />
            </label>
            <button
                type="submit"
                className="justify-self-start rounded bg-slate-800 px-4 py-2 text-white cursor-pointer hover:bg-slate-700 transition-colors duration-150 ease-in-out"
            >
                Save a bookmark
            </button>
        </form>
    )
}