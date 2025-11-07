import { Injectable, computed, inject, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Product } from '../../core/shared/interfaces';
import { BUTTON_LABEL_BACK, ERROR_LOADING_PRODUCT, ERROR_NOT_FOUND_PRODUCT, ITERATOR_FORM_PRODUCT_DETAILS, ROUTE_CATALOG, TITLE_PRODUCT_DETAILS } from './product-detail.constants';
import { ProductApiService } from '../../core/services/product-api.service';
import { AlertsService } from '../../core/services/alerts.service';
import { firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';

@Injectable()
export class ProductDetailService {

  private fb = inject(FormBuilder);

  private productApiService = inject(ProductApiService);
  private alertsService = inject(AlertsService);
  private router = inject(Router);

  public formProductDetail = this.fb.nonNullable.group({
    name: this.fb.control<string>({value: '', disabled: false}),
    sku: this.fb.control<string>({value: '', disabled: false}),
    price: this.fb.control<number>({value: 0, disabled: false}),
    stock: this.fb.control<number>({value: 0, disabled: false}),
    status: this.fb.control<string>({value: '', disabled: false}),
  });

  private loading = signal<boolean>(false);

  public isLoading = computed(() => this.loading());

  public iteratorForm = computed(() => ITERATOR_FORM_PRODUCT_DETAILS);

  public title = computed<string>(() => TITLE_PRODUCT_DETAILS);

  public buttonLabelBack = computed<string>(() => BUTTON_LABEL_BACK);

  constructor() { }

  private fetchProductById(id: string) {
    return this.productApiService.getProductById(id);
  }

  public async loadProduct(id: string) {
    this.loading.set(true);
    try {
      const product =  await firstValueFrom(this.fetchProductById(id));
      if(!product) {
        this.handleErrorNotFoundProduct();
        return;
      }
      this.setForm(product);
    } catch (error) {
      this.handlerErrorLoadingProduct();
    } finally {
      this.loading.set(false);
    }
  }

  private handlerErrorLoadingProduct() {
    this.alertsService.showAlertError(ERROR_LOADING_PRODUCT);
  }

  private handleErrorNotFoundProduct(): void {
    this.alertsService.showAlertError(ERROR_NOT_FOUND_PRODUCT);
    this.navigateToCatalog();
  }


  private setForm(product: Product){
    this.formProductDetail.patchValue(product);
  }

  public navigateToCatalog() {
    this.router.navigate([ROUTE_CATALOG]);
  }

  

}
