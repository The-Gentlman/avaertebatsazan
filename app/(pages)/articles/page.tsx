export const dynamic = "force-dynamic";

import prisma from "@/lib/prisma";
import { PostType } from "@/types";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { faIR } from "date-fns/locale";
import { PageHeaders } from "@/components/ui/Headers";
import parse from "html-react-parser";
import BlogList from "@/components/Blogs/BlogComt";

export default async function ArticlesPage() {
    const articles: PostType[] = await prisma.post.findMany({
        orderBy: {
            createdAt: "desc",
        },
        include: {
            category: true,
        },
    });

    if (!articles || articles.length === 0) {
        return (
            <div className="w-full min-h-screen flex justify-center items-center bg-gray-50">
                <div className="text-center p-8 max-w-md">
                    <div className="text-6xl mb-4">📝</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        هیچ مقاله‌ای یافت نشد
                    </h2>
                    <p className="text-gray-600">
                        در حال حاضر مقاله‌ای برای نمایش وجود ندارد.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <section className="bg-gray-50/25 min-h-screen pt-10">
            <div className="max-w-3xl mx-auto px-4 py-16">
                {/* Page Header */}
                <PageHeaders title="مقالات و آموزش‌ها" />

                {/* Articles List */}
                <div className="space-y-6">
                    {articles.map((article) => {
                        const formattedDate = formatDistanceToNow(
                            new Date(article.createdAt),
                            {
                                addSuffix: true,
                                locale: faIR,
                            }
                        );
                        const strippedText = (article.content || "").replace(
                            /<[^>]+>/g,
                            ""
                        );
                        const previewText =
                            strippedText.substring(0, 150) +
                            (strippedText.length > 150 ? "..." : "");
                        const contentPreview = parse(previewText);

                        return (
                            <div
                                key={article.id}
                                className="border-b border-gray-200 pb-4 last:border-none"
                            >
                                {/* Category */}
                                {article.category && (
                                    <span className="text-sm text-blue-600 font-medium">
                                        {article.category.nameFa} /{" "}
                                        {article.category.name}
                                    </span>
                                )}

                                {/* Title */}
                                <h2 className="text-xl font-semibold mt-1">
                                    <Link
                                        href={`/articles/${article.id}`}
                                        className="hover:text-blue-600 transition-colors"
                                    >
                                        {article.title}
                                    </Link>
                                </h2>

                                {/* Content Preview */}
                                <p className="text-gray-600 text-sm mt-1">
                                    {contentPreview}
                                </p>

                                {/* Metadata */}
                                <div className="text-xs text-gray-500 mt-2">
                                    {formattedDate}
                                </div>

                                {/* Read More */}
                                <div className="mt-2 flex flex-nowrap justify-end mx-14">
                                    <Link
                                        href={`/articles/${article.id}`}
                                        className="text-blue-600 text-sm hover:underline"
                                    >
                                        ادامه مطلب →
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <BlogList />
        </section>
    );
}
