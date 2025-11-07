import { stateProducts } from "../interfaces/product.interface";
import { SelectOption } from "../interfaces/selectOption.interface";

export const INITIAL_STATE_PRODUCTS : stateProducts = {
    products: [],
    loading: false,
    error: null
};

export const TITLE_PAGE_CATALOG = 'Catálogo de Productos';

export const PRODUCT_ADD_TOOLTIP : string ='Agregar un nuevo producto al catálogo';

export const TITLE_DELETE_PRODUCT : string = 'Eliminar Producto';
export const MESSAGE_DELETE_PRODUCT : string = '¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer.';

export const MESSAGE_UPDATE_PRODUCT_SUCCESS : string = 'Producto actualizado con éxito.';
export const MESSAGE_UPDATE_PRODUCT_ERROR : string = 'Error al actualizar el producto.';

export const MESSAGE_CREATE_PRODUCT_SUCCESS : string = 'Producto creado con éxito.';
export const MESSAGE_CREATE_PRODUCT_ERROR : string = 'Error al crear el producto.';

export const MESSAGE_DELETE_PRODUCT_SUCCESS : string = 'Producto eliminado con éxito.';
export const MESSAGE_DELETE_PRODUCT_ERROR : string = 'Error al eliminar el producto.';

export const ROUTE_PRODUCT_DETAILS : string = 'product/';

export const CREATE_PRODUCT_BUTTON_LABEL : string = 'Crear Producto';

export const LABEL_SEARCH_INPUT : string = 'Buscar Producto';
export const PLACEHOLDER_SEARCH_INPUT : string = 'Ingresa el nombre o SKU del producto';

export const LABEL_SEARCH_STATUS : string = 'Filtrar por Estado';

export const EMPTY_PRODUCTS : string = 'No hay productos disponibles.';

export const OPTIONS_STATUS_PRODUCT: SelectOption[] = [
    { value: 'active', label: 'Activo' },
    { value: 'inactive', label: 'Inactivo' },
    { value: 'discontinued', label: 'Descontinuado' }
]

export const FILTER_OPTIONS_STATUS_PRODUCT: SelectOption[] = [
    { value: 'all', label: 'Todos' },
    ...OPTIONS_STATUS_PRODUCT,
]