import { Row, Col, Button, Divider, Tabs, Table, Card } from "antd";
import { FaShieldAlt, FaTag, FaTruck, FaHeadset } from "react-icons/fa";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ProductImageGallery } from "@/components/products/ProductImageGallery";

interface ProductProps {
    params: { id: string };
}

export default async function ProductPage({ params }: ProductProps) {
    const { id } = await params;

    if (!id) {
        return notFound();
    }

    const productId = Number(id);
    if (isNaN(productId)) {
        return notFound();
    }

    const product = await prisma.product.findUnique({
        where: { id: productId },
        include: {
            categories: true,
            reviews: true,
        },
    });

    if (!product) {
        return <div className="flex justify-center items-center h-screen">
            <h1 className="text-2xl font-bold text-gray-800">محصول یافت نشد</h1>
        </div>;
    }

    const productInfoData = Object.entries(product.details || {}).map(
        ([key, value]) => ({
            name: key.charAt(0).toUpperCase() + key.slice(1),
            value: String(value)
        })
    );

    const productDetailesData = [
        {
            key: "1",
            label: "توضیحات",
            children: (
                <div className="p-4 bg-gray-50 rounded-lg">
                    <h2 className="text-md font-medium leading-relaxed">{product.description || "توضیحاتی برای این محصول ثبت نشده است."}</h2>
                </div>
            ),
        },
        {
            key: "2",
            label: "مشخصات فنی",
            children: (
                <Table
                    columns={[
                        { title: "ویژگی", dataIndex: "name", key: "name", className: "font-samim" },
                        { title: "توضیحات", dataIndex: "value", key: "value", className: "font-samim" },
                    ]}
                    dataSource={productInfoData}
                    pagination={false}
                    rowKey="name"
                    className="border rounded-lg overflow-hidden"
                />
            ),
        },
    ];

    return (
        <section className="py-24 bg-gray-50 px-4 md:px-8 min-h-screen font-samim">
            <div className="max-w-7xl mx-auto">
                <Row gutter={[32, 48]} className="mb-8">
                    {/* Image Gallery Column - Client Component */}
                    <Col xs={24} md={10} lg={8}>
                        <ProductImageGallery images={product.images || []} />
                    </Col>

                    {/* Details Column */}
                    <Col xs={24} md={14} lg={8}>
                        <div className="bg-white p-6 rounded-lg shadow-sm h-full">
                            <h1 className="font-bold text-gray-800 mb-2">{product.title}</h1>
                            <h2 className="text-xl text-gray-700 mb-1">{product.name}</h2>
                            <h3 className="text-gray-500 mb-4">برند: <span className="font-semibold">{product.brand || "مشخص نشده"}</span></h3>

                            <Divider className="my-4" />

                            <div className="mb-6">
                                <h2 className="text-lg font-samim mb-3">ویژگی‌ها</h2>
                                <div className="flex flex-wrap gap-2">
                                    {product.type.map((feature: string) => (
                                        <span key={feature} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <Divider className="my-4" />

                            <div className="flex items-center gap-4 mb-4 font-samim">
                                <div className="flex items-center gap-2">
                                    <FaShieldAlt className="text-blue-600" />
                                    <span className="text-sm">گارانتی معتبر</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaTag className="text-blue-600" />
                                    <span className="text-sm">ضمانت اصل بودن</span>
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* Price and Actions */}
                    <Col xs={24} md={14} lg={8} className="md:col-start-13 lg:col-start-auto h-full">
                        <Card className="shadow-sm border-0 h-full font-samim">
                            <div className="space-y-4">
                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <h3 className="text-gray-700">گارانتی: <span className="font-medium">شرکت آوا ارتباط سازان</span></h3>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <h3 className="text-gray-700">رنگ: <span className="font-medium">مشکی</span></h3>
                                </div>

                                <div className="p-4 bg-blue-50 rounded-lg text-center my-6">
                                    {product.isAvailable ? (
                                        <>
                                            <span className="block text-green-600 font-bold mb-1">موجود</span>
                                            {/* <span className="text-2xl font-bold text-gray-800">{product.price} تومان</span> */}
                                        </>
                                    ) : (
                                        <span className="text-xl font-bold text-red-600">ناموجود</span>
                                    )}
                                </div>

                                <Button
                                    type="primary"
                                    block
                                    size="large"
                                    href="/contact_us"
                                    className="bg-blue-600 hover:bg-blue-700 h-12 text-lg font-samim"
                                >
                                    برای اطلاع از محصول تماس بگیرید
                                </Button>

                                <div className="flex justify-between items-center p-3 mt-4">
                                    <div className="flex items-center gap-2">
                                        <FaTruck className="text-gray-600" />
                                        <span className="text-sm text-gray-700">تحویل سریع</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaHeadset className="text-gray-600" />
                                        <span className="text-sm text-gray-700">مشاوره خرید</span>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </Col>
                </Row>

                {/* Product Details Tabs */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <Tabs
                        defaultActiveKey="1"
                        items={productDetailesData}
                        className="product-details-tabs"
                        tabBarStyle={{
                            marginBottom: 0,
                            padding: "0 16px",
                            borderBottom: "1px solid #f0f0f0",
                        }}
                        tabBarGutter={32}
                        size="large"
                        animated={{ tabPane: true }}
                        tabPosition="top"
                        type="card"
                    />
                </div>
            </div>
        </section>
    );
};
