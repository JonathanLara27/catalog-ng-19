import { Component, Input, input } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule, MatToolbarModule],
  template: `
    <mat-toolbar color="primary" class="page-header">
      <span>{{ title() }}</span>
    </mat-toolbar>
  `,
  styles: [`
    .page-header {
      font-size: 1.25rem;
      font-weight: 500;
      padding: 0 1rem;
    }
  `]
})
export class PageHeaderComponent {
  public title = input.required<string>();
}