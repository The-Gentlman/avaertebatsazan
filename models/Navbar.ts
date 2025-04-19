const NavbarData = {
    links: [
        {
            parent: "صفحه اصلی",
            children: null,
            link: "/",
        },
        {
            parent: "محصولات",
            children: [
                {
                    name: "تمامی محصولات",
                    link: "/products",
                    desc: "اطلاعات بیسیم های شرکت",
                },
                {
                    name: "ضد انفجار",
                    link: "/products?category=4",
                    desc: "بیسیم های ضد انفجار",
                },
                {
                    name: "دریایی",
                    link: "/products?category=1",
                    desc: "بیسیم های دریایی",
                },
                {
                    name: "هوایی",
                    link: "/products?category=2",
                    desc: "بیسیم های هوایی",
                },
                {
                    name: "خودرویی",
                    link: "/products?category=3",
                    desc: "بیسیم های خودرویی",
                },
                {
                    name: "تکرار کننده",
                    link: "/products?category=7",
                    desc: "تکرار کننده های موتورولا",
                },
                {
                    name: "شخصی",
                    link: "/products?category=5",
                    desc: "بیسیم های شخصی",
                },
                {
                    name: "لوازم جانبی",
                    link: "/products?category=6",
                    desc: "لوازم جانبی",
                },
            ],
        },
        {
            parent: "اطلاعات",
            children: [
                {
                    name: "درباره ما",
                    link: "/about",
                    desc: "درباره ی شرکت",
                },
                {
                    name: "تماس با ما",
                    link: "/contact_us",
                    desc: "اطلاعات شرکت ",
                },
            ],
        },
        {
            parent: "وبلاگ",
            children: [
                {
                    name: "مقالات",
                    link: "/articles",
                    desc: "مقاله های مرتبط با شرکت",
                },
                {
                    name: "فایل ها",
                    link: "/files",
                    desc: "فایل های آموزشی",
                },
            ],
        },
    ],
    // action: {
    //     name: "Sign In",
    //     link: "/signin"
    // }
};

export default NavbarData;
