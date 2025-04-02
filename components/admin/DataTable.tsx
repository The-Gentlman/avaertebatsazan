/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Table, Modal, Button, Form, Input, Switch, Upload, Select } from 'antd';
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
    const [images, setImages] = useState<string[]>([]);
    const [categories, setCategories] = useState<{ label: string; value: string }[]>([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await fetch("/api/admin/categories");
            const data = await res.json();
            const options = data.map((cat: any) => ({
                label: cat.name,
                value: cat.id,
            }));
            setCategories(options);
        } catch (err) {
            console.error("Error fetching categories:", err);
        }
    };

    const handleFileChange = async (file: File, multiple: boolean) => {
        const uploadedUrl = await uploadFile(file, "category");
        if (uploadedUrl) {
            setImages((prevImages) => (multiple ? [...prevImages, uploadedUrl] : [uploadedUrl]));
            form.setFieldsValue({ images: multiple ? [...images, uploadedUrl] : [uploadedUrl] });
        }
    };

    const handleSave = async (values: any) => {
        values.images = images; // Ensure images are stored properly
        onSave(values);
    };

    return (
        <Modal
            open={isOpen}
            title="Add Product"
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
                            <Form.Item key={field.name} name={field.name} label={field.label} rules={[{ required: field.required }]}>
                                {field.type === "textarea" ? <Input.TextArea /> : <Input />}
                            </Form.Item>
                        );
                    }
                    if (field.type === "file") {
                        return (
                            <Form.Item key={field.name} name={field.name} label={field.label}>
                                <Upload
                                    beforeUpload={(file) => {
                                        handleFileChange(file, field.multiple);
                                        return false;
                                    }}
                                    multiple={field.multiple} // Control multiple uploads
                                    showUploadList={false}
                                >
                                    <Button icon={<UploadOutlined />}>
                                        {field.multiple ? "Select Images" : "Select Image"}
                                    </Button>
                                </Upload>
                                <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                                    {images.map((url, index) => (
                                        <img key={index} src={url} alt={`Uploaded ${index}`} style={{ width: 80, height: 80, borderRadius: 5 }} />
                                    ))}
                                </div>
                            </Form.Item>
                        );
                    }
                    if (field.name === "categories") {
                        return (
                            <Form.Item key={field.name} name={field.name} label={field.label} rules={[{ required: true }]}>
                                <Select
                                    mode="multiple" // Allow selecting multiple categories
                                    options={categories}
                                    placeholder="Select Categories"
                                />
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
