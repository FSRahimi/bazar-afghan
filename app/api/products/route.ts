import { NextRequest, NextResponse } from "next/server";

import {
    products,
    type Product,
} from "@/lib/products";

const productList: Product[] = [...products];


interface NewProduct {
    name: string;
    price: number;
    seller: string;
    category: string;

} 


export async function GET() {
    return NextResponse.json<{
        success: boolean;
        products: Product[];
    }>({
        success: true,
        products: productList,
    },
    {status: 200}
);
}
    


export async function POST(request: NextRequest) {
    let body: unknown;
    try {
        body = await request.json();
    } catch (error) {
        return NextResponse.json(
            { success: false, message: "Invalid JSON" },
            { status: 400 }
        );
    }
    if (
        typeof body !== "object" || body === null ||
        Array.isArray(body) ){

            return NextResponse.json(
                { success: false, message: "Invalid request body" },
                { status: 400 }
            );

        }

        const data = body as Record<string, unknown>;

        if(
            typeof data.name !== "string" ||
            data.name.trim().length < 3 ||
            data.name.length > 100 ||
            typeof data.price !== "number" ||
            data.price <= 0 ||
            typeof data.seller !== "string" ||
            data.seller.trim().length < 3 ||
            data.seller.length > 100 ||
            typeof data.category !== "string" ||
            data.category.trim().length < 3 ||
            data.category.length > 100
        ) {
            return NextResponse.json(
                { success: false, message: "Invalid product data" },
                { status: 400 }
            );
        }
            
      const newProductData: NewProduct = {
            name: data.name as string,
            price: data.price as number,
            seller: data.seller as string,
            category: data.category as string
        };

        const slug = newProductData.name.toLocaleLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

        if(!slug) {
            return NextResponse.json(
                { success: false, message: "Invalid product slug" },
                { status: 400 }
            );
        }
        if(productList.some(p => p.slug === slug)) {
            return NextResponse.json(
                { success: false, message: "Product with this slug already exists" },
                { status: 409 }
            );
        }

        const newProduct: Product = {
            id: Math.max(0, ...productList.map(p => p.id)) + 1,
            ...newProductData,
            slug,
            image: "",
            description: "",
            name: newProductData.name,
            category: newProductData.category,
            price: newProductData.price,
            seller: newProductData.seller,
        };
        productList.push(newProduct);
        
        return NextResponse.json<{
            success: boolean;
            product: Product;
        }>(
            { success: true, product: newProduct },
            { status: 201 }
        );

    }