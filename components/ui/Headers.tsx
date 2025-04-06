"use client";
import { Typography } from 'antd';

const { Title } = Typography;

interface PageHeadersProps {
    title: string;
}

export const PageHeaders = ({ title }: PageHeadersProps) => {
    return (
        <div className="text-center mb-12">
            <Title level={2} className="text-gray-800 mb-2 !text-3xl font-bold">
                {title}
            </Title>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
        </div>
    );
};
