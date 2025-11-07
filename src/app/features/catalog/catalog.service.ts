import { computed, inject, Injectable, resource, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';

import { AlertsService } from '../../core/services/alerts.service';
import { ProductApiService } from '../../core/services/product-api.service';
import { ProductUpdateDTO, status, ProductCreateDTO, ModalOptions, Product,  } from '../../core/shared/interfaces';
import { CREATE_PRODUCT_BUTTON_LABEL, EMPTY_PRODUCTS, FILTER_OPTIONS_STATUS_PRODUCT, LABEL_SEARCH_INPUT, LABEL_SEARCH_STATUS, MESSAGE_CREATE_PRODUCT_ERROR, MESSAGE_CREATE_PRODUCT_SUCCESS, MESSAGE_DELETE_PRODUCT_ERROR, MESSAGE_DELETE_PRODUCT_SUCCESS, MESSAGE_UPDATE_PRODUCT_ERROR, MESSAGE_UPDATE_PRODUCT_SUCCESS, PLACEHOLDER_SEARCH_INPUT, ROUTE_PRODUCT_DETAILS, TITLE_PAGE_CATALOG } from '../../core/shared/constants';
import { openModal } from '../../core/shared/helpers/openModal';
import { UpsertProductDialogComponent } from './components/upsertProductDialog/upsertProductDialog.component';

@Injectable()
export class CatalogService {

  private readonly productApiService = inject(ProductApiService)
  private readonly alertsService = inject(AlertsService);

  private dialog = inject(MatDialog);
  private router = inject(Router);

  private fb = inject(FormBuilder);

  constructor() { 
    this.valueChangesStatus();
    this.valueChangesSearch();
  }

  private stateStatus = signal<status | 'all'>('all');

  private productResource = resource({
    loader: async () => await firstValueFrom(this.productApiService.getProducts(this.stateStatus())),
  })

  public titlePage = computed(() => TITLE_PAGE_CATALOG);

  public createButtonLabel = computed(() => CREATE_PRODUCT_BUTTON_LABEL);

  private searching = signal<boolean>(false);

  public isSearching = computed(() => this.searching());

  private productsFilteredSearch = signal<Product[]>([]);

  public productsFilteredSearch$ = computed(() => this.productsFilteredSearch());

  public optionsStatusFilter = computed(() => FILTER_OPTIONS_STATUS_PRODUCT);

  public labelSearchInput = computed(() => LABEL_SEARCH_INPUT);
  public placeHolderSearchInput = computed(() => PLACEHOLDER_SEARCH_INPUT);
  public labelSearchStatus = computed(() => LABEL_SEARCH_STATUS);
  public emptyProducts = computed(() => EMPTY_PRODUCTS);

  private  products = computed(() => this.productResource.value()?.data ?? []);
  public productsToShow = computed(() => {
    if(this.isSearching()){
      return this.productsFilteredSearch();
    }
    return this.products();
  })
  public total = computed(() => this.productResource.value()?.data?.length ?? 0);
  public isLoadingProducts = computed(() => this.productResource.isLoading());
  public error = computed(() => this.productResource.error());

  public form = this.fb.nonNullable.group({
    search: this.fb.control<string>(''),
    status: this.fb.control<status | 'all'>('all'),
  });

  private valueChangesStatus() {
    this.form.get('status')?.valueChanges.subscribe({
      next: (status: status | 'all' | null) => {
        if(!status) return;
        this.stateStatus.set(status);
        this.fetchProducts();
      }
    });
  }

  private valueChangesSearch() {
    this.form.get('search')?.valueChanges.subscribe({
      next: (search: string | null) => {
        this.searching.set(!!search);
        if(!search) return;
        const filteredProducts = this.filterProduct(search);
        this.productsFilteredSearch.set(filteredProducts);
      }
    });
  }

  private filterProduct(search:string) {
    //filtramos por nombre o sku, que los incluya, no es case sensitive
    const filteredProducts = this.products().filter(product => 
      product.name.toLowerCase().includes(search.toLowerCase()) || 
      product.sku.toLowerCase().includes(search.toLowerCase())
    );
    return filteredProducts;
  }

  private fetchProducts() {
    this.productResource.reload();
  }

  private fetchUpdateProducts(id: string, product: ProductUpdateDTO) {
    return this.productApiService.patchProduct(id, product);
  }

  private handlerUpdateProductSuccess() {
    this.fetchProducts();
    this.alertsService.showAlertSuccess(MESSAGE_UPDATE_PRODUCT_SUCCESS);
  }

  private handlerUpdateProductError() {
    this.alertsService.showAlertError(MESSAGE_UPDATE_PRODUCT_ERROR);
  }

  private async updateProduct(id: string, product: ProductUpdateDTO) {
    try { 
      await firstValueFrom(this.fetchUpdateProducts(id, product));
      this.handlerUpdateProductSuccess();
    } catch (error) {
      this.handlerUpdateProductError();
    }
  }

  public async openModalUpdateProduct(product: Product) {
    const modalOptions: ModalOptions = {
      width: '400px',
      data: {product},
    }
    const dialogRef = openModal(this.dialog, UpsertProductDialogComponent, modalOptions);
    const result : null | ProductUpdateDTO = await firstValueFrom(dialogRef.afterClosed());
    if(!result) return;
    this.updateProduct(product.id, result);
  }

  private fetchCreateProduct(product: ProductCreateDTO) {
    return this.productApiService.createProduct(product);
  }

  private handlerCreateProductSuccess() {
    this.fetchProducts();
    this.alertsService.showAlertSuccess(MESSAGE_CREATE_PRODUCT_SUCCESS);
  }

  private handlerCreateProductError() {
    this.alertsService.showAlertError(MESSAGE_CREATE_PRODUCT_ERROR);
  }

  private async createProduct(product: ProductCreateDTO) {
    try {
      await firstValueFrom(this.fetchCreateProduct(product));
      this.handlerCreateProductSuccess();
    } catch (error) {
      this.handlerCreateProductError();
    }
  }

  public async openModalCreateProduct() {
    const modalOptions: ModalOptions = {
      width: '400px',
    }
    const dialogRef = openModal(this.dialog, UpsertProductDialogComponent, modalOptions);
    const result : null | ProductCreateDTO = await firstValueFrom(dialogRef.afterClosed());
    if(!result) return;
    this.createProduct(result);
  }

  private fetchDeleteProduct(id: string) {
    return this.productApiService.deleteProduct(id);
  }

  private handlerDeleteProductSuccess() {
    this.fetchProducts();
    this.alertsService.showAlertSuccess(MESSAGE_DELETE_PRODUCT_SUCCESS);
  }

  private handlerDeleteProductError() {
    this.alertsService.showAlertError(MESSAGE_DELETE_PRODUCT_ERROR);
  }

  public async deleteProduct(id: string) {
    try {
      await firstValueFrom(this.fetchDeleteProduct(id));
      this.handlerDeleteProductSuccess();
    } catch (error) {
      this.handlerDeleteProductError();
    }
  }

  public navigateToDetailsProduct(id: string) {
    this.router.navigate([ROUTE_PRODUCT_DETAILS, id]);
  }


}
