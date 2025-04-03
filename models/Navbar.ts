const NavbarData = {
    links: [
        {
            parent: "صفحه اصلی",
            children: null,
            link: "/"
        },
        {
            parent: "محصولات",
            children: [
                {
                    name: "تمامی محصولات",
                    link: "/products",
                    desc: "اطلاعات بیسیم های شرکت"
                },
                {
                    name: "بیسیم",
                    link: "/payments",
                    desc: "اطلاعات بیسیم های شرکت"
                },
                {
                    name: "رادیو",
                    link: "/checkout",
                    desc: "انواع رادیوها"
                }
            ]
        },
        {
            parent: "اطلاعات",
            children: [
                {
                    name: "درباره ما",
                    link: "/about",
                    desc: "درباره ی شرکت"
                },
                {
                    name: "تماس با ما",
                    link: "/contact_us",
                    desc: "اطلاعات شرکت "
                }
            ]
        },
        {
            parent: "بلاگ",
            children: [
                {
                    name: "مقالات",
                    link: "/articles",
                    desc: "مقاله های مرتبط با شرکت"
                },
                {
                    name: "فایل ها",
                    link: "/files",
                    desc: "فایل های آموزشی"
                }
            ]
        }
    ]
    // action: {
    //     name: "Sign In",
    //     link: "/signin"
    // }
};

export default NavbarData;
