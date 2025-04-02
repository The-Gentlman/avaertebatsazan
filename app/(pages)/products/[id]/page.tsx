import { Row, Col, Button, Divider, Tabs, Table, Card } from "antd";
import { FaShieldAlt, FaTag, FaTruck, FaHeadset } from "react-icons/fa";
import Image from "next/image";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";


interface ProductProps {
    params: { id: string };
}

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
        return <h1>محصول یافت نشد</h1>;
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
                <h1>{product.description || "توضیحاتی برای این محصول ثبت نشده است."}</h1>
            ),
        },
        {
            key: "2",
            label: "مشخصات فنی",
            children: (
                <Table
                    columns={[
                        { title: "ویژگی", dataIndex: "name", key: "name" },
                        { title: "توضیحات", dataIndex: "value", key: "value" },
                    ]}
                    dataSource={productInfoData}
                    pagination={false}
                    rowKey="name"
                />
            ),
        },
    ];


    return (
        <section className="py-32 bg-white px-8">
            <Row gutter={[24, 48]}>
                {/* Image Column */}
                <Col xs={24} md={8}>
                    <Card
                        cover={
                            <Image
                                src={product.images?.[0] || ""}
                                alt={product.name}
                                width={500}
                                height={500}
                                className="rounded-lg h-full w-full"
                            />
                        }
                    >
                        <div className="flex gap-4 justify-center py-4">
                            {product.images?.map((imageurl, index) => {
                                const imageUrl = imageurl;
                                return (
                                    <Image
                                        key={index}
                                        src={imageUrl}
                                        alt={`Thumbnail ${index + 1}`}
                                        width={100}
                                        height={100}
                                        className="w-16 h-16 object-cover rounded-md cursor-pointer hover:opacity-80 transition-transform"
                                    />
                                );
                            })}
                        </div>
                    </Card>
                </Col>

                {/* Details Column */}
                <Col xs={24} md={8}>
                    <h1 className="py-2">{product.title}</h1>
                    <h2 className="block">{product.name}</h2>
                    <h3 className="block text-gray-500 ">برند: {product.brand || "مشخص نشده"}</h3>
                    <Divider />
                    <div>
                        <h1>ویژگی‌ها</h1>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {product.type.map((feature: string) => (
                                <span key={feature} className="px-3 py-1 bg-gray-200 rounded text-gray-500">
                                    {feature}
                                </span>
                            ))}
                        </div>
                    </div>
                </Col>

                {/* Price and Actions */}
                <Col xs={24} md={8}>
                    <Card>
                        <h2 className="block h-10">گارانتی: شرکت آوا ارتباط سازان</h2>
                        <h2 className="block h-10">رنگ: مشکی</h2>
                        <h1 className="block text-lg my-2 py-4">{product.price + " تومان"}</h1>
                        <Button type="primary" block className="bg-[#0958d9] hover:bg-[#0949b1]">
                            برای اطلاع از محصول تماس بگیرید
                        </Button>
                    </Card>
                </Col>
            </Row>
            <Divider />

            {/* Icons Section */}
            <div className="text-center">
                <div className="flex justify-center gap-8 mb-4">
                    <div>
                        <FaShieldAlt />
                        <span>گارانتی معتبر</span>
                    </div>
                    <div>
                        <FaTag />
                        <span>ضمانت اصل بودن کالا</span>
                    </div>
                    <div>
                        <FaTruck />
                        <span>تحویل سریع</span>
                    </div>
                    <div>
                        <FaHeadset />
                        <span>مشاوره خرید</span>
                    </div>
                </div>
            </div>
            <Divider />

            <Tabs defaultActiveKey="1" items={productDetailesData} />;

        </section>
    );
};

