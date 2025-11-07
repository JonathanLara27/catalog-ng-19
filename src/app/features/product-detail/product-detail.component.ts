import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProductDetailService } from './product-detail.service';
import { PageHeaderComponent } from '../../core/shared/components/page-header/page-header.component';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { getFieldErrors, isValidField } from '../../core/shared/helpers/validateForms';
import { ActivatedRoute } from '@angular/router';
import { AlertsService } from '../../core/services/alerts.service';
import { ERROR_ID_ROUTE } from './product-detail.constants';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatProgressBarModule,
    PageHeaderComponent,

  ],
  providers: [
    ProductDetailService,
  ],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProductDetailComponent { 

  private readonly productDetailService = inject(ProductDetailService);
  private readonly alertService = inject(AlertsService);
  private route = inject(ActivatedRoute);


  public title = this.productDetailService.title;

  public form = this.productDetailService.formProductDetail;
  public iteratorForm = this.productDetailService.iteratorForm;
  public buttonLabelBack = this.productDetailService.buttonLabelBack;

  public isLoading = this.productDetailService.isLoading;

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    const productId = this.getProductIdFromUrl();
    if(!productId) {
      this.handleErrorNotFoundId();
      return;
    }
    this.productDetailService.loadProduct(productId.toString());
  }

  private handleErrorNotFoundId(): void {
    this.alertService.showAlertError(ERROR_ID_ROUTE);
  }

  private getProductIdFromUrl(): string | null {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (!idParam) return null;

    return idParam
  }

  public navigateToCatalog(): void {
    this.productDetailService.navigateToCatalog();
  }

  public isValidField(field: string, fg: FormGroup): boolean | null {
    return isValidField(field, fg);
  }

  public getFieldErrors(field: string, fg: FormGroup): string | null {
    return getFieldErrors(field, fg);
  } 
}
