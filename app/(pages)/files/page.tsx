export const dynamic = "force-dynamic";
import {
    Button,
    Card,
    Row,
    Col,
} from "antd";
import Image from "next/image";
import { FilesType } from "@/types";
import prisma from "@/lib/prisma";
import { PageHeaders } from "@/components/ui/Headers";

export default async function FilesDownload() {
    const downloads: FilesType[] = await prisma.file.findMany({});

    if (downloads.length === 0) {
        return (
            <div className="relative w-full min-h-screen bg-white pt-[8%] mt-[2rem]">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <p >
                        فایلی یافت نشد
                    </p>
                    <p>No files available to download</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full min-h-screen bg-white pt-[8%] mt-[2rem]">
            <PageHeaders title="فایل ها" />

            <div className="max-w-7xl mx-auto px-4 py-8">
                <Row gutter={[16, 16]}>
                    {downloads.map((file) => (
                        <Col key={file.id} xs={24} sm={12} md={8} lg={6}>
                            <Card
                                hoverable
                                style={{
                                    borderRadius: "12px",
                                    height: "320px",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                }}
                                className="shadow-lg hover:scale-105 transition-transform duration-200 ease-in-out"
                                cover={
                                    <div
                                        style={{
                                            height: "100px",
                                            overflow: "hidden",
                                        }}
                                    >
                                        <Image
                                            src={file.image || "/images/NotFound.jpg"}
                                            alt={file.name}
                                            width={100}
                                            height={100}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                            }}
                                        />
                                    </div>
                                }
                            >
                                <div>
                                    <p
                                        style={{
                                            marginBottom: "8px",
                                            textAlign: "center",
                                        }}
                                    >
                                        <strong>{file.name}</strong>
                                    </p>
                                    <div className="text-xs mb-4 text-left ltr line-clamp-3">
                                        {file.description}
                                    </div>
                                </div>
                                <div className="w-full flex justify-center">
                                    <Button
                                        type="primary"
                                        shape="round"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href={file.filePath || ""}
                                        className="bg-gradient-to-r from-blue-500 to-blue-700 border-none hover:from-blue-600 hover:to-blue-800 text-white"
                                    >
                                        دانلود
                                    </Button>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        </div>
    );
}

