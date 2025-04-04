/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Button, Form, Input, notification } from "antd";

const { TextArea } = Input;

const ContactForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [form] = Form.useForm();
  const onFinish = async (values: any) => {
    try {
      setIsLoading(true);

      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("email", values.email);
      formData.append("message", values.message);

      if (values.phone) {
        formData.append("phone", values.phone);
      }

      if (values.companyName) {
        formData.append("companyName", values.companyName);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to send email.");
      }

      form.resetFields();

      notification.success({
        message: "ارسال موفق",
        description: "ایمیل با موفقیت ارسال شد.",
        placement: "topRight",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      notification.error({
        message: "خطا در ارسال",
        description: "ارسال ایمیل با مشکل مواجه شد. لطفا دوباره تلاش کنید.",
        placement: "topRight",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form
      form={form}
      onFinish={onFinish}
      layout="vertical"
      className="max-w-lg mx-auto"
    >
      <Form.Item
        name="name"
        label="نام"
        rules={[
          { required: true, message: "لطفا نام خود را وارد کنید" },
          { min: 3, message: "نام شما باید حداقل ۳ کاراکتر داشته باشد" }
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="email"
        label="ایمیل"
        rules={[
          { required: true, message: "لطفا ایمیل خود را وارد کنید" },
          { type: "email", message: "لطفا یک ایمیل معتبر وارد کنید" }
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="phone"
        label="شماره تلفن (اختیاری)"
        rules={[
          {
            pattern: /^[0-9+\-\s()]*$/,
            message: "لطفا شماره تلفن معتبر وارد کنید"
          }
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="companyName"
        label="نام شرکت (اختیاری)"
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="message"
        label="پیام"
        rules={[
          { required: true, message: "لطفا پیام خود را وارد کنید" },
          { min: 4, message: "پیام شما باید حداقل ۴ کاراکتر داشته باشد" },
          { max: 320, message: "پیام شما نباید بیشتر از ۳۲۰ کاراکتر باشد" }
        ]}
      >
        <TextArea rows={4} />
      </Form.Item>

      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          className="w-full"
          loading={isLoading}
        >
          ارسال
        </Button>
      </Form.Item>
    </Form>
  );
};

export default ContactForm;