import { Card, Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import Link from "next/link";
import { PageHeaders } from "../ui/Headers";

const blogs = [
    {
        title: "نماینده رسمی فروش بی‌سیم موتورولا در ایران – آوا ارتباط سازان",
        url: "https://avaertebat.blogsky.com/",
        description:
            "معرفی آوا ارتباط سازان به‌عنوان واردکننده رسمی و فروشنده دستگاه‌های بی‌سیم موتورولا در ایران تحت نظارت سازمان تنظیم مقررات و ارتباطات رادیویی.",
    },
    {
        title: "راهنمای جامع تجهیزات بی‌سیم صنعتی – آوا ارتباط سازان",
        url: "https://ertebatsazan.blogfa.com/",
        description:
            "راهنمای کامل تجهیزات بی‌سیم مناسب برای محیط‌های صنعتی مانند پالایشگاه‌ها، شامل بی‌سیم‌های دستی و خودرویی، ریپیترها، آنتن‌ها و لوازم جانبی.",
    },
];

const BlogList = () => {
    return (
        <div className="space-y-8 my-10">
            <PageHeaders title="وبلاگ" />
            <h2 className="text-lg font-bold text-center text-gray-800 my-5">
                برای اطلاعات بیشتر از زمینه تجهیزات بیسیم های آنالوگ و DMR حتما
                از وبلاگهای زیر بازید فرمائید
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-4">
                {blogs.map((blog, idx) => (
                    <Card
                        key={idx}
                        title={blog.title}
                        className="shadow-md hover:shadow-xl transition-shadow duration-300 font-samim bg-white"
                        actions={[
                            <Link
                                key="read"
                                href={blog.url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button
                                    type="primary"
                                    icon={<ArrowRightOutlined />}
                                    className="font-samim"
                                >
                                    مطالعه مقاله
                                </Button>
                            </Link>,
                        ]}
                    >
                        <p className="text-gray-600">{blog.description}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default BlogList;
