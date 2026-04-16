import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

import { Category } from '../../data/category';
import { CategoryService } from '../../services/category.service';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-add-post',
  standalone: false,
  templateUrl: './add-post.html',
  styleUrl: './add-post.css'
})
export class AddPost implements OnInit {

  postForm!: FormGroup;
  categories: Category[] = [];
  submitted = false;

  private readonly toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true
  });

  constructor(
    private fb: FormBuilder,
    private postService: PostService,
    private categoryService: CategoryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      categoryId: ['', [Validators.required]],
      content: ['', [Validators.required, Validators.maxLength(2500)]]
    });

    this.categoryService.getAll().subscribe({
      next: (categories) => (this.categories = categories),
      error: () => (this.categories = [])
    });
  }

  get title() {
    return this.postForm.get('title')!;
  }

  get categoryId() {
    return this.postForm.get('categoryId')!;
  }

  get content() {
    return this.postForm.get('content')!;
  }

  submit(): void {
    this.submitted = true;
    if (this.postForm.invalid) {
      this.toast.fire({ icon: 'error', title: 'Please review your post' });
      return;
    }

    this.postService.create(this.postForm.value).subscribe({
      next: () => {
        this.toast.fire({ icon: 'success', title: 'Post Submitted Successfully' });
        this.router.navigate(['/']);
      },
      error: () => {
        this.toast.fire({ icon: 'error', title: 'Failed to create post' });
      }
    });
  }
}
