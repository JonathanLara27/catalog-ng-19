import { IteratorForm } from "../../../../core/shared/interfaces";

export const TITLE_PRODUCT_DIALOG_CREATE = 'Crear Nuevo Producto';
export const TITLE_PRODUCT_DIALOG_UPDATE = 'Actualizar Producto';

export const BUTTON_PRODUCT_DIALOG_CREATE = 'Crear Producto';
export const BUTTON_PRODUCT_DIALOG_UPDATE = 'Actualizar Producto';

export const ITERATOR_FORM_PRODUCT_DIALOG : IteratorForm[] = [
    //name,sku,price,stock,status
    {
        label: 'Nombre',
        formControlName: 'name',
        type: 'text',
        placeholder: 'Ingrese el nombre del producto',
    },
    {
        label: 'SKU',
        formControlName: 'sku',
        type: 'text',
        placeholder: 'Ingrese el SKU del producto',
    },
    {
        label: 'Precio',
        formControlName: 'price',
        type: 'number',
        placeholder: 'Ingrese el precio del producto',
    },
    {
        label: 'Stock',
        formControlName: 'stock',
        type: 'number',
        placeholder: 'Ingrese el stock del producto',
    },
    // {
    //     label: 'Estado',
    //     formControlName: 'status',
    //     type: 'select',
    //     placeholder: 'Seleccione el estado del producto',
    //     options: [
    //         { value: 'active', viewValue: 'Activo' },
    //         { value: 'inactive', viewValue: 'Inactivo' },
    //         { value: 'discontinued', viewValue: 'Descontinuado' }
    //     ]
    // }
]