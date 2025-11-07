import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';
import { ENDPOINT_PRODUCTS } from '../shared/constants';
import { Product, ProductCreateDTO, ProductResponse, ProductUpdateDTO, status } from '../shared/interfaces';
@Injectable({
  providedIn: 'root'
})
export class ProductApiService {

  private readonly http = inject(HttpClient);

  private readonly base_url = ENDPOINT_PRODUCTS;

  constructor() { }

  public getProducts(status: status | 'all' = 'all'): Observable<ProductResponse> {
    return this.http.get<Product[]>(this.base_url).pipe(
      // Simulate filtering by status
      // In real API, you would pass status as query param
      map((resp: Product[]) => {
        if (status === 'all') {
          return { data: resp };
        }
        const productsFiltered = resp.filter(product => product.status === status);
        return { data: productsFiltered };
      })
    )
  }

  public getProductById(id: string): Observable<Product | null> {
    return this.http.get<Product>(`${this.base_url}${id}`).pipe(
      catchError(error => {
        if (error.status === 404) {
          return of(null);
        }
        throw error;
      })
    );
  }


  public createProduct(product: ProductCreateDTO) {
    return this.http.post<Product>(this.base_url, product);
  }

  public patchProduct(id: string, product: ProductUpdateDTO) {
    return this.http.patch<Product>(`${this.base_url}${id}`, product);
  }

  public deleteProduct(id: string) {
    return this.http.delete<void>(`${this.base_url}${id}`);
  }


}
