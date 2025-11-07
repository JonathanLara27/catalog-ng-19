import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Product } from '../../interfaces/product.interface';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { PRICE_LABEL, EDIT_BUTTON_LABEL, EDIT_TOOLTIP,STATUS_LABEL,STOCK_LABEL,VIEW_DETAILS_BUTTON_LABEL,VIEW_DETAILS_TOOLTIP, SKU_LABEL } from './product-card-contants';


@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatDividerModule,
    MatChipsModule,


  ],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent { 

  public product = input.required<Product>();

  public action = output<{type: 'view' | 'edit', product: Product}>();

  public skuLabel = computed(() => SKU_LABEL);
  public priceLabel = computed(() => PRICE_LABEL);
  public stockLabel = computed(() => STOCK_LABEL);
  public statusLabel = computed(() => STATUS_LABEL);
  public viewDetailsButtonLabel = computed(() => VIEW_DETAILS_BUTTON_LABEL);
  public viewDetailsTooltip = computed(() => VIEW_DETAILS_TOOLTIP);
  public editButtonLabel = computed(() => EDIT_BUTTON_LABEL);
  public editTooltip = computed(() => EDIT_TOOLTIP);

  public emitViewDetails(): void {
    this.action.emit({type: 'view', product: this.product()});
  }

  public emitEditProduct(): void {
    this.action.emit({type: 'edit', product: this.product()});
  }

}
