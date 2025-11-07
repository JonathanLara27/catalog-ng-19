export type status = 'active' | 'inactive' | 'discontinued';

export interface Product {
    id: string;
    name: string;
    sku: string;
    price: number;
    stock: number;
    status: status;
}

export interface ProductCreateDTO extends Omit<Product, 'id'> {}

export interface ProductUpdateDTO extends Partial<ProductCreateDTO> {}

export interface ProductResponse {
    data: Product[];
}

export interface stateProducts {
    products: Product[];
    loading: boolean;
    error: string | null;
}