export type MetaType = {
    title: string;
    ogTitle: string;
    author: { name: string };
    description: string;
    tags: Array<string>;
};

export type CategoryType = {
    id: number;
    name: string;
    nameFa: string;
    description: string;
    image?: string;
    isActive: boolean;
};

export type ReviewType = {
    id: number;
    review: string;
    rating: number;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
    productId: number;
    userId: number;
};

export type ProductType = {
    id: number;
    name: string;
    title: string | null;
    description: string | null;
    type: Array<string>;
    categoriesIds: Array<number>;
    brand: string | null;
    quantity: number;
    price: number;
    images: Array<string>;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
    isAvailable: boolean;
    data: JSON | null;
    details: JSON | null;
    categories: Array<CategoryType>;
    reviews: Array<ReviewType>;
};

export type FilesType = {
    id: number;
    name: string;
    description: string | null;
    filePath: string | null;
    image: Array<string>;
    createdAt: Date;
    is_active: boolean;
};

export type PostType = {
    id: number;
    title: string;
    content: string;
    tags: Array<string>;
    published: boolean;
    category: CategoryType | null;
    categoryId: number | null;
    createdAt: Date;
    updatedAt: Date;
};
