import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CatalogService } from './catalog.service';
import { ProductApiService } from '../../core/services/product-api.service';
import { ProductCardComponent } from '../../core/shared/components/product-card/product-card.component';
import { PageHeaderComponent } from '../../core/shared/components/page-header/page-header.component';
import { MatButtonModule } from '@angular/material/button';
import { Product } from '../../core/shared/interfaces';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatProgressBarModule,
    ProductCardComponent,
    PageHeaderComponent,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
],
  providers: [
    CatalogService,
    ProductApiService,
  ],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CatalogComponent {

  private readonly catalogService = inject(CatalogService);



  public products = this.catalogService.productsToShow;
  public total = this.catalogService.total;
  public isLoadingProducts = this.catalogService.isLoadingProducts;
  public isSearching = this.catalogService.isSearching;
  public error = this.catalogService.error;

  public form = this.catalogService.form;

  public titlePage = this.catalogService.titlePage;

  public createButtonLabel = this.catalogService.createButtonLabel;

  public optionsStatusFilter = this.catalogService.optionsStatusFilter;
  public labelSearchInput = this.catalogService.labelSearchInput;
  public placeHolderSearchInput = this.catalogService.placeHolderSearchInput;
  public labelSearchStatus = this.catalogService.labelSearchStatus;
  public emptyProducts = this.catalogService.emptyProducts;

  public handleProductAction(event: {type: 'view' | 'edit', product: Product}): void {
    if (event.type === 'view') {
      // abrir modal o navegar
      this.catalogService.navigateToDetailsProduct(event.product.id);
    } else {
      // lógica de edición
      this.catalogService.openModalUpdateProduct(event.product);
    }

  }

  public openModalCreateProduct(): void {
    this.catalogService.openModalCreateProduct();
  }

 }
