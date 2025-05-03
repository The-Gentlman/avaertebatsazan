import { Card, Row, Col } from "antd";
import Image from "next/image";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { ProductType } from "@/types";
import Paragraph from "antd/es/typography/Paragraph";
import ProductToolbar from "@/components/products/ProductToolbar";
import { PageHeaders } from "@/components/ui/Headers";
import PaginationControl from "@/components/AppLayout/Pagination";

interface ProductsPageProps {
    searchParams: {
        category?: string;
        brand?: string;
        sort?: string;
        search?: string;
        page?: string;
    };
}

const PRODUCTS_PER_PAGE = 24;

export default async function ProductsPage({
    searchParams,
}: ProductsPageProps) {
    const { category, brand, sort = "id", search, page = "1" } = searchParams;
    const currentPage = parseInt(page, 10) || 1;

    let where: any = {};

    if (category) {
        where.categoriesIds = { has: category };
    }
    if (brand) {
        where.brand = brand;
    }
    if (search) {
        where.OR = [
            { name: { contains: search, mode: "insensitive" } },
            { title: { contains: search, mode: "insensitive" } },
            { type: { has: search } },
        ];
    }

    const totalCount = await prisma.product.count({ where });

    const products = await prisma.product.findMany({
        where,
        orderBy: {
            [sort]: "asc",
        },
        skip: (currentPage - 1) * PRODUCTS_PER_PAGE,
        take: PRODUCTS_PER_PAGE,
    });

    const rawBrands = await prisma.product.findMany({
        where: { brand: { not: null } },
        select: { brand: true },
        distinct: ["brand"],
    });
    const brands = rawBrands.map((b: any) => b.brand);

    const categoryIdsRaw = await prisma.product.findMany({
        select: { categoriesIds: true },
    });

    const categoryIds = [
        ...new Set(
            categoryIdsRaw.flatMap((p: any) =>
                p.categoriesIds.map((id: string) => Number(id))
            )
        ),
    ];

    const categoriesData = await prisma.category.findMany({
        where: { id: { in: categoryIds } },
        select: { id: true, nameFa: true },
    });

    if (!products || products.length === 0) {
        return (
            <div className="w-full min-h-screen flex justify-center items-center bg-gray-100">
                <div className="text-lg text-gray-600">
                    در حال حاضر محصولی موجود نیست.
                </div>
            </div>
        );
    }

    return (
        <section className="w-full min-h-screen flex justify-center px-4 pt-24 pb-8">
            <div className="w-full max-w-7xl px-6 py-10 bg-gray-100 shadow-xl rounded-xl">
                {/* Title */}
                <PageHeaders title="محصولات" />

                {/* Toolbar */}
                <div className="w-full md:w-3/4 mx-auto bg-gray-50 p-4 mb-8 rounded-lg shadow-md">
                    <ProductToolbar
                        brands={brands}
                        categories={categoriesData}
                    />
                </div>

                {/* Products Grid */}
                <Row gutter={[16, 16]} justify="center">
                    {products.map((product: ProductType) => (
                        <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
                            <Link
                                href={`/products/${product.id}`}
                                className="block"
                            >
                                <Card
                                    className="h-[450px] w-full max-w-[300px] mx-auto flex flex-col justify-between rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
                                    hoverable
                                    cover={
                                        <div className="h-[220px] w-full flex items-center justify-centerrounded-t-lg overflow-hidden">
                                            <div className="relative w-auto h-full">
                                                <Image
                                                    src={
                                                        product.images[0] ||
                                                        "/images/NotFound.jpg"
                                                    }
                                                    alt={
                                                        product.name ||
                                                        "Default Product"
                                                    }
                                                    layout="fill"
                                                    objectFit="contain"
                                                    style={{
                                                        objectFit: "contain",
                                                    }}
                                                    className="transition-transform duration-300 hover:scale-105"
                                                />
                                            </div>
                                        </div>
                                    }
                                >
                                    <div className="px-4 py-5 text-center">
                                        <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
                                            {product.name}
                                        </h2>
                                        <Paragraph
                                            type="secondary"
                                            ellipsis={{ rows: 2 }}
                                            className="text-sm text-gray-600"
                                        >
                                            {product.title}
                                        </Paragraph>
                                        <div className="p-1 bg-blue-50 rounded-lg text-center my-6">
                                            {product.isAvailable ? (
                                                <>
                                                    <span className="block text-green-600 font-bold mb-1 font-samim">
                                                        موجود
                                                    </span>
                                                    {/* <span className="text-2xl font-bold text-gray-800">{product.price} تومان</span> */}
                                                </>
                                            ) : (
                                                <span className="text-xl font-bold text-red-600">
                                                    ناموجود
                                                </span>
                                            )}
                                        </div>
                                        <span className="font-samim text-gray-600 hover:text-blue-400 hover:scale-110 transition-all duration-300 mb-1 ">
                                            اطلاعات بیشتر
                                        </span>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                    ))}
                </Row>

                {/* Pagination */}
                <div className="mt-8 flex justify-center">
                    <PaginationControl
                        currentPage={currentPage}
                        totalItems={totalCount}
                        pageSize={PRODUCTS_PER_PAGE}
                        searchParams={searchParams}
                    />
                </div>
            </div>
        </section>
    );
}
