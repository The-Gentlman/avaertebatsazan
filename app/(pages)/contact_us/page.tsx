import '@ant-design/v5-patch-for-react-19';
import { ContactForm } from "@/components/contact";
import ContactComponent from "@/components/contact/Contact";
import React from "react";

const About = () => (
    <section>
        <ContactComponent />
        <div className="relative mx-auto max-w-4xl px-6 py-4">
            <ContactForm />
        </div>
    </section>
);

export default About;
