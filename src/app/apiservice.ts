
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  constructor(private http: HttpClient) {}

  // Get all products
  getProduct() {
    return this.http.get("https://fakestoreapi.com/products");
  }

  // Get product by ID
  getProductById(id: number) {
    return this.http.get(`https://fakestoreapi.com/products/${id}`);
  }
getSingleProduct(id: any) {
  return this.http.get(`https://fakestoreapi.com/products/${id}`);
}

}