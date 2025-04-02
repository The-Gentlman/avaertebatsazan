/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Table, Modal, Button, Form, Input, Switch, Upload } from 'antd';
import { useEffect, useState } from 'react';
import { UploadOutlined } from '@ant-design/icons';
import { uploadFile } from "@/hooks/useFileUpload";

interface DataTableProps {
    columns: { key: string; label: string }[];
    data: any[];
    actions?: { label: string; onClick: (row: any) => void }[];
}

export function DataTable({ columns, data, actions }: DataTableProps) {
    const tableColumns = [
        ...columns.map(col => ({
            title: col.label,
            dataIndex: col.key,
            key: col.key,
        })),
        ...(actions ? [{
            title: 'Actions',
            key: 'actions',
            render: (_: any, row: any) => (
                <>
                    {actions.map(action => (
                        <Button key={action.label} onClick={() => action.onClick(row)}>{action.label}</Button>
                    ))}
                </>
            ),
        }] : []),
    ];

    return <Table columns={tableColumns} dataSource={data} rowKey="id" />;
}

interface DataModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (values: any) => void;
    initialValues: any;
    fields: any;
}

export function DataModal({ isOpen, onClose, onSave, initialValues, fields }: DataModalProps) {
    const [form] = Form.useForm();
    const [image, setImage] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    const handleFileChange = async (file: File) => {
        setImage(file);

        const uploadedUrl = await uploadFile(file, "category");
        if (uploadedUrl) {
            setImageUrl(uploadedUrl);
        }
    };

    const handleFileUpload = async (file: File) => {
        const uploadedUrl = await uploadFile(file, "category");
        return uploadedUrl;
    };

    const handleSave = async (values: any) => {
        if (imageUrl) {
            values.image = imageUrl;
        }
        onSave(values);
    };

    return (
        <Modal
            open={isOpen}
            title="Add Category"
            onCancel={onClose}
            onOk={() => form.submit()}
        >
            <Form
                form={form}
                initialValues={initialValues}
                onFinish={handleSave}
                layout="vertical"
            >
                {fields.map((field: any) => {
                    if (field.type === "text" || field.type === "textarea") {
                        return (
                            <Form.Item key={field.name} name={field.name} label={field.label} rules={[{ required: true }]}>
                                {field.type === "textarea" ? <Input.TextArea /> : <Input />}
                            </Form.Item>
                        );
                    }
                    if (field.type === "file") {
                        return (
                            <Form.Item key={field.name} name={field.name} label={field.label}>
                                <Upload
                                    beforeUpload={(file) => {
                                        handleFileChange(file);
                                        return false;
                                    }}
                                    showUploadList={false}
                                >
                                    <Button icon={<UploadOutlined />}>Select Image</Button>
                                </Upload>
                                {imageUrl && (
                                    <img
                                        src={imageUrl}
                                        alt="Selected"
                                        style={{ width: 100, height: 100, marginTop: 10 }}
                                    />
                                )}
                            </Form.Item>
                        );
                    }
                    return null;
                })}

                <Form.Item name="isActive" label="Active" valuePropName="checked">
                    <Switch />
                </Form.Item>
            </Form>
        </Modal>
    );
}