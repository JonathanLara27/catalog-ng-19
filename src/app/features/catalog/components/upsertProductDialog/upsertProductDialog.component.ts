import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { UpsertProductDialogService } from './upsertProductDialog.service';
import { MatSelectModule } from '@angular/material/select';
import { HeaderDialogComponent } from '../../../../core/shared/components/header-dialog/header-dialog.component';
import { FooterDialogComponent } from '../../../../core/shared/components/footer-dialog/footer-dialog.component';
import { Product } from '../../../../core/shared/interfaces';
import { getFieldErrors, isValidField } from '../../../../core/shared/helpers/validateForms';

@Component({
  selector: 'app-upsert-product-dialog',
  standalone: true,
  imports: [
    CommonModule,

    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,

    HeaderDialogComponent,
    FooterDialogComponent,
  ],
  providers : [
    UpsertProductDialogService,
  ],
  templateUrl: './upsertProductDialog.component.html',
  styleUrl: './upsertProductDialog.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UpsertProductDialogComponent { 

  private readonly upsertProductDialogService = inject(UpsertProductDialogService);
  private readonly dialogRef = inject(MatDialogRef<UpsertProductDialogComponent>);

  private data: { product?: Product } = inject(MAT_DIALOG_DATA);

  public title = this.upsertProductDialogService.title$;
  public titleButton = this.upsertProductDialogService.titleButton$;

  public formProduct = this.upsertProductDialogService.formProduct;

  public iteratorForm = this.upsertProductDialogService.iteratorForm;

  public optionsStatus = this.upsertProductDialogService.optionsStatus;

  private initializeForm() {
    console.log("🚀 ~ UpsertProductDialogComponent ~ initializeForm ~ this.data:", this.data)
    if (!this.data?.product) return;
    this.upsertProductDialogService.setFormToEdit(this.data.product);
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  public close() {
    this.dialogRef.close(null);
  }

  public isValidField(field: string, fg: FormGroup): boolean | null {
    return isValidField(field, fg);
  }

  public getFieldErrors(field: string, fg: FormGroup): string | null {
    return getFieldErrors(field, fg);
  }

  public submitForm() {
    if (this.formProduct.invalid) return this.formProduct.markAllAsTouched();
    const option = this.data?.product ? 'update' : 'create';
    const data = this.upsertProductDialogService.buildData(option);
    this.dialogRef.close(data);
  }

}
