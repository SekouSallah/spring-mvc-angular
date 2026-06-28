import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html'
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];
  loading = true;
  productToDelete: Product | null = null;
  showDeleteModal = false;
  notification: { message: string; type: 'success' | 'danger' | 'info' } | null = null;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.showNotification('Erreur lors du chargement des produits.', 'danger');
      }
    });
  }

  toggleSelected(product: Product): void {
    const newValue = !product.selected;
    this.productService.updateSelected(product.id, newValue).subscribe({
      next: (updated) => {
        product.selected = updated.selected;
        if (updated.selected) {
          this.showNotification(`"${product.name}" a été sélectionné.`, 'success');
        } else {
          this.showNotification(`"${product.name}" a été désélectionné.`, 'info');
        }
      },
      error: () => {
        this.showNotification('Erreur lors de la mise à jour.', 'danger');
      }
    });
  }

  confirmDelete(product: Product): void {
    this.productToDelete = product;
    this.showDeleteModal = true;
  }

  cancelDelete(): void {
    this.productToDelete = null;
    this.showDeleteModal = false;
  }

  onDelete(): void {
    if (!this.productToDelete) return;
    const product = this.productToDelete;
    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== product.id);
        this.showNotification(`"${product.name}" a été supprimé.`, 'success');
        this.cancelDelete();
      },
      error: () => {
        this.showNotification('Erreur lors de la suppression.', 'danger');
        this.cancelDelete();
      }
    });
  }

  totalProducts(): number {
    return this.products.length;
  }

  selectedCount(): number {
    return this.products.filter(p => p.selected).length;
  }

  private showNotification(message: string, type: 'success' | 'danger' | 'info'): void {
    this.notification = { message, type };
    setTimeout(() => {
      this.notification = null;
    }, 3000);
  }

}
