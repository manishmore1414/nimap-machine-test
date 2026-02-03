import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];
  selectedCategory: Category = { name: '', description: '' };
  isEditMode: boolean = false;
  showForm: boolean = false;

  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        alert('Error loading categories');
      }
    });
  }

  openForm(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.selectedCategory = { name: '', description: '' };
  }

  closeForm(): void {
    this.showForm = false;
    this.selectedCategory = { name: '', description: '' };
    this.isEditMode = false;
  }

  editCategory(category: Category): void {
    this.selectedCategory = { ...category };
    this.isEditMode = true;
    this.showForm = true;
  }

  saveCategory(): void {
    if (!this.selectedCategory.name) {
      alert('Please enter category name');
      return;
    }

    if (this.isEditMode && this.selectedCategory.id) {
      this.categoryService.updateCategory(this.selectedCategory.id, this.selectedCategory).subscribe({
        next: () => {
          this.loadCategories();
          this.closeForm();
          alert('Category updated successfully');
        },
        error: (error) => {
          console.error('Error updating category:', error);
          alert('Error updating category');
        }
      });
    } else {
      this.categoryService.createCategory(this.selectedCategory).subscribe({
        next: () => {
          this.loadCategories();
          this.closeForm();
          alert('Category created successfully');
        },
        error: (error) => {
          console.error('Error creating category:', error);
          alert('Error creating category');
        }
      });
    }
  }

  deleteCategory(id: number): void {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.loadCategories();
          alert('Category deleted successfully');
        },
        error: (error) => {
          console.error('Error deleting category:', error);
          alert('Error deleting category. It may have associated products.');
        }
      });
    }
  }
}
