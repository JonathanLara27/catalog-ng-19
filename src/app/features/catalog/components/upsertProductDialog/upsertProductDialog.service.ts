import { Injectable, computed, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

import { BUTTON_PRODUCT_DIALOG_CREATE, BUTTON_PRODUCT_DIALOG_UPDATE, ITERATOR_FORM_PRODUCT_DIALOG, TITLE_PRODUCT_DIALOG_CREATE, TITLE_PRODUCT_DIALOG_UPDATE } from './upsertProductDialog.constants';
import { Product, ProductCreateDTO, ProductUpdateDTO, SelectOption, status } from '../../../../core/shared/interfaces';
import { OPTIONS_STATUS_PRODUCT } from '../../../../core/shared/constants';

@Injectable()
export class UpsertProductDialogService {

  private fb = inject(FormBuilder);

  public formProduct = this.fb.nonNullable.group({
    id: this.fb.control<string |  null>(null),
    name: this.fb.control<string>('', [Validators.required, Validators.maxLength(100)]),
    sku: this.fb.control<string>('', [Validators.required, Validators.minLength(12), Validators.maxLength(12)]),
    price: this.fb.control<number>(0, [Validators.required, Validators.min(0)]),
    stock: this.fb.control<number>(0, [Validators.required, Validators.min(0)]),
    status: this.fb.control<status>('active', [Validators.required]),
  });

  public iteratorForm = computed(() => ITERATOR_FORM_PRODUCT_DIALOG);

  public optionsStatus = computed<SelectOption[]>(() => OPTIONS_STATUS_PRODUCT);

  public title = signal<string>(TITLE_PRODUCT_DIALOG_CREATE);
  public title$ = computed(() => this.title());

  public titleButton = signal<string>(BUTTON_PRODUCT_DIALOG_CREATE);
  public titleButton$ = computed(() => this.titleButton());

  constructor() { }

  private setTitlteToEdit(){
    this.title.set(TITLE_PRODUCT_DIALOG_UPDATE);
  }

  private setTittleButtonToEdit(){
    this.titleButton.set(BUTTON_PRODUCT_DIALOG_UPDATE);
  }

  public setFormToEdit(product: Product){
    this.formProduct.patchValue(product);
    this.setTitlteToEdit();
    this.setTittleButtonToEdit();
  }

  public resetForm(){
    this.formProduct.reset();
  }

  public buildData(option: 'create' | 'update'): ProductCreateDTO | ProductUpdateDTO {
    const formValue = this.formProduct.getRawValue();
    const {id, ...rest} = formValue;
    if(option === 'create'){
      return rest as ProductCreateDTO;
    } else {
      return {id: id!, ...rest} as ProductUpdateDTO;
    }
    
  }


}
