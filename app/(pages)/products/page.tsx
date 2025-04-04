import { Card, Row, Col } from "antd";
import Image from "next/image";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { ProductType } from "@/types";
import Paragraph from "antd/es/typography/Paragraph";


interface ProductsPageProps {
    searchParams: { category?: string };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
    const category = await searchParams.category;
    let products: ProductType[];

    if (category) {
        products = await prisma.product.findMany({
            where: {
                categoriesIds: {
                    has: String(category),
                },
            },
        });
    } else {
        products = await prisma.product.findMany();
    }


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
        <section className="w-full min-h-screen flex justify-center items-center pt-24 pb-5">
            <div className="w-[85%] px-6 py-8 bg-gray-50 shadow-lg rounded-lg">
                <div className="text-gray-800 mb-2 !text-3xl font-bold text-center pb-14">
                    محصولات
                </div>
                <Row gutter={[20, 20]} justify="center">
                    {products.map((product) => (
                        <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
                            <Link href={`/products/${product.id}`} className="block">
                                <Card
                                    className="h-[380px] w-[290px] flex flex-col justify-between rounded-lg shadow-md hover:shadow-2xl transition-shadow duration-300"
                                    hoverable
                                    cover={
                                        <div className="h-[220px] w-full flex items-center justify-center rounded-t-lg overflow-hidden">
                                            <div className="relative w-[200px] h-[200px] flex items-center justify-center mx-auto my-auto">
                                                <Image
                                                    src={
                                                        product.images[0]
                                                            ? `${product.images[0]}`
                                                            : "/images/NotFound.jpg"
                                                    }
                                                    alt={product.name || "Default Product"}
                                                    layout="fill"
                                                    objectFit="contain"
                                                    className="justify-center mx-auto my-auto"
                                                />
                                            </div>
                                        </div>
                                    }
                                >
                                    <div className="px-4 text-center">
                                        <h1 className="text-lg font-semibold text-gray-800 mb-2">
                                            {product.name}
                                        </h1>
                                        <Paragraph type="secondary" ellipsis={{ rows: 2 }} className="text-sm text-gray-600">
                                            {product.description}
                                        </Paragraph>
                                    </div>
                                </Card>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </div>
        </section>
    );
};