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
    brand: string | null;
    quantity: number;
    price: number;
    images: Array<string>;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
    isAvailable: boolean;
    data: any | null;
    details: any | null;
    categories: Array<CategoryType>;
    reviews: Array<ReviewType>;
};
