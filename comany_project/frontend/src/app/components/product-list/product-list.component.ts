import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  selectedProduct: Product = { name: '', description: '', price: 0, categoryId: null as any };
  isEditMode: boolean = false;
  showForm: boolean = false;

  // Pagination
  currentPage: number = 1;
  totalPages: number = 1;
  totalItems: number = 0;
  pageSize: number = 10;
  pageSizes: number[] = [5, 10, 20, 50];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  loadProducts(): void {
    this.productService.getAllProducts(this.currentPage, this.pageSize).subscribe({
      next: (data) => {
        this.products = data.products;
        this.totalItems = data.totalItems;
        this.totalPages = data.totalPages;
        this.currentPage = data.currentPage;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        alert('Error loading products');
      }
    });
  }

  openForm(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.selectedProduct = { name: '', description: '', price: 0, categoryId: null as any };
  }

  closeForm(): void {
    this.showForm = false;
    this.selectedProduct = { name: '', description: '', price: 0, categoryId: null as any };
    this.isEditMode = false;
  }

  editProduct(product: Product): void {
    this.selectedProduct = { ...product };
    this.isEditMode = true;
    this.showForm = true;
  }

  saveProduct(): void {
    if (!this.selectedProduct.name || !this.selectedProduct.price || !this.selectedProduct.categoryId || this.selectedProduct.categoryId === 0) {
      alert('Please fill all required fields and select a valid category');
      return;
    }

    if (this.isEditMode && this.selectedProduct.id) {
      this.productService.updateProduct(this.selectedProduct.id, this.selectedProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeForm();
          alert('Product updated successfully');
        },
        error: (error) => {
          console.error('Error updating product:', error);
          alert('Error updating product');
        }
      });
    } else {
      this.productService.createProduct(this.selectedProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeForm();
          alert('Product created successfully');
        },
        error: (error) => {
          console.error('Error creating product:', error);
          alert('Error creating product');
        }
      });
    }
  }

  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
          alert('Product deleted successfully');
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          alert('Error deleting product');
        }
      });
    }
  }

  // Pagination methods
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadProducts();
    }
  }

  onPageSizeChange(): void {
    this.currentPage = 1;
    this.loadProducts();
  }

  getPages(): number[] {
    const pages: number[] = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(this.totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }
}