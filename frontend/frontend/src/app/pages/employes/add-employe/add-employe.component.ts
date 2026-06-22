import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeService } from '../../../core/services/employe.service';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';

@Component({
  selector: 'app-add-employe',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, NavbarComponent],
  templateUrl: './add-employe.component.html',
  styleUrls: ['./add-employe.component.scss']
})
export class AddEmployeComponent {
  form: FormGroup;
  loading = false;
  error = '';

  constructor(private fb: FormBuilder, private employeService: EmployeService, private router: Router) {
    this.form = this.fb.group({
      fullname: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\sÀ-ÿ]+$/)]],
      email:    ['', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[c][o][m]$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.employeService.create(this.form.value).subscribe({
      next: () => this.router.navigate(['/employes']),
      error: (err) => { this.error = err.error?.message || 'Erreur'; this.loading = false; }
    });
  }
}
