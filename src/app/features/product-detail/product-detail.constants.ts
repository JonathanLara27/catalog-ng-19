import { IteratorForm } from "../../core/shared/interfaces";

export const TITLE_PRODUCT_DETAILS = 'Infmormación del Producto';

export const BUTTON_LABEL_BACK = 'Volver al Catálogo';

export const ROUTE_CATALOG = '/catalog';

export const ERROR_ID_ROUTE = 'El ID del producto proporcionado en la ruta no es válido.';

export const ERROR_LOADING_PRODUCT = 'Error al cargar el producto. Por favor, inténtelo de nuevo más tarde.';

export const ERROR_NOT_FOUND_PRODUCT = 'Producto no encontrado. Por favor, verifique el ID del producto e inténtelo de nuevo.';

export const ITERATOR_FORM_PRODUCT_DETAILS : IteratorForm[] = [
    //name,sku,price,stock,status
    {
        label: 'Nombre',
        formControlName: 'name',
        type: 'text',
        placeholder: '',
    },
    {
        label: 'SKU',
        formControlName: 'sku',
        type: 'text',
        placeholder: '',
    },
    {
        label: 'Precio',
        formControlName: 'price',
        type: 'number',
        placeholder: '',
    },
    {
        label: 'Stock',
        formControlName: 'stock',
        type: 'number',
        placeholder: '',
    },
    {
        label: 'Estado',
        formControlName: 'status',
        type: 'text',
        placeholder: '',
    }
]