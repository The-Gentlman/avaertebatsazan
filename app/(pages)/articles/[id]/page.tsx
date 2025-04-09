/* eslint-disable @typescript-eslint/no-explicit-any */
import { notFound } from "next/navigation";
import { Button } from "antd";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import { faIR } from "date-fns/locale";
import parse from "html-react-parser";
import Image from "next/image";

interface ArticlePageProps {
    params: {
        id: string;
    };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
    const { id } = params;

    if (!id) return notFound();

    const postId = Number(id);
    if (isNaN(postId)) return notFound();

    const article = await prisma.post.findUnique({
        where: { id: postId },
    });
    const products = await prisma.product.findMany({
        where: {
            categoriesIds: {
                has: String(article?.categoryId),
            },
            name: {
                contains: article?.tags?.join(","),
            },
        },
    });
    if (!article) {
        return (
            <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
                <div className="text-6xl mb-4">😕</div>
                <h1 className="text-2xl font-bold text-gray-800 mb-4">
                    محصول یافت نشد
                </h1>
                <Link href="/articles">
                    <Button type="primary" size="large">
                        بازگشت به مقالات
                    </Button>
                </Link>
            </div>
        );
    }

    const formattedDate = article.createdAt
        ? formatDistanceToNow(new Date(article.createdAt), {
              addSuffix: true,
              locale: faIR,
          })
        : "";

    return (
        <section className="bg-gray-50 pt-16 pb-20 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Article Header with Better Gradient Background */}
                <div className="relative rounded-xl overflow-hidden shadow-2xl mb-10">
                    <div className="h-48 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600"></div>
                    <div className="absolute bottom-0 w-full p-6 md:p-8">
                        <h1 className="text-white text-2xl md:text-4xl font-bold leading-tight">
                            {article.title}
                        </h1>
                    </div>
                </div>

                {/* Article Meta Info - Only Date */}
                {formattedDate && (
                    <div className="text-gray-500 mb-8 pb-4 border-b border-gray-200">
                        <div className="flex items-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 mr-2"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span className="text-sm">{formattedDate}</span>
                        </div>
                    </div>
                )}

                {/* Article Content with Proper Typography */}
                <div className="prose prose-lg max-w-none text-gray-700 rich-text-content">
                    {parse(article.content || "")}
                </div>

                {/* Tags if available */}
                {article.tags && (
                    <div className="mt-10 flex flex-wrap gap-2">
                        {article.tags.map((tag: any, index: number) => (
                            <span
                                key={index}
                                className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full"
                            >
                                {tag.trim()}
                            </span>
                        ))}
                    </div>
                )}
                {/* Related Products Section */}
                {products.length > 0 && (
                    <div className="mt-16 bg-white rounded-xl shadow-md p-6">
                        <div className="flex items-center mb-8 border-b pb-4">
                            <span className="w-1.5 h-6 bg-blue-600 rounded-full mr-3"></span>
                            <h2 className="text-2xl font-bold text-gray-800">
                                محصولات مرتبط
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                            {products.map((product: any) => (
                                <Link
                                    href={`/products/${product.id}`}
                                    key={product.id}
                                    className="block"
                                >
                                    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-[-5px]">
                                        {product.images &&
                                        product.images.length > 0 ? (
                                            <div className="relative h-52 overflow-hidden">
                                                <Image
                                                    src={product.images[0]}
                                                    alt={
                                                        product.title ||
                                                        "Product image"
                                                    }
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                    className="object-cover transition-transform duration-500 hover:scale-110"
                                                />
                                                {product.brand && (
                                                    <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs py-1 px-2 rounded-md font-medium">
                                                        {product.brand}
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="h-52 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                                                <span className="text-white font-medium">
                                                    تصویر موجود نیست
                                                </span>
                                            </div>
                                        )}
                                        <div className="p-4">
                                            {product.name && (
                                                <h3 className="font-bold text-lg text-gray-800 mb-2">
                                                    {product.name}
                                                </h3>
                                            )}
                                            {product.title && (
                                                <p className="text-sm text-gray-600 line-clamp-2 min-h-12">
                                                    {product.title}
                                                </p>
                                            )}
                                            <div className="flex justify-between items-center mt-4">
                                                <span className="text-sm text-gray-500">
                                                    مشاهده جزئیات
                                                </span>
                                                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-blue-600">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <line
                                                            x1="5"
                                                            y1="12"
                                                            x2="19"
                                                            y2="12"
                                                        ></line>
                                                        <polyline points="12 5 19 12 12 19"></polyline>
                                                    </svg>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Back to Articles Button */}
                <div className="mt-12 flex justify-center">
                    <Link href="/articles">
                        <Button
                            type="primary"
                            size="large"
                            className="px-6 py-2 h-auto flex items-center gap-2"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                            بازگشت به مقالات
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
