
// Client component for image gallery with interactive functionality
"use client";
import Image from "next/image";
import { useState } from "react";

export function ProductImageGallery({ images }) {
    const [selectedImage, setSelectedImage] = useState(images[0] || "");

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="mb-4 aspect-square relative rounded-lg overflow-hidden border">
                <Image
                    src={selectedImage}
                    alt="Product Image"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                    className="object-contain"
                />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((imageUrl: string, index: number) => (
                    <div
                        key={index}
                        className={`relative min-w-16 h-16 border-2 rounded cursor-pointer ${selectedImage === imageUrl ? 'border-blue-500' : 'border-gray-200'
                            }`}
                        onClick={() => setSelectedImage(imageUrl)}
                    >
                        <Image
                            src={imageUrl}
                            alt={`Thumbnail ${index + 1}`}
                            fill
                            sizes="64px"
                            className="object-cover rounded"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}