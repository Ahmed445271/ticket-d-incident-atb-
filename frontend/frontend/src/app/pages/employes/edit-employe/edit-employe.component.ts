import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeService } from '../../../core/services/employe.service';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';

@Component({
  selector: 'app-edit-employe',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, NavbarComponent],
  templateUrl: './edit-employe.component.html',
  styleUrls: ['./edit-employe.component.scss']
})
export class EditEmployeComponent implements OnInit {
  form: FormGroup;
  loading = false;
  loadingData = true;
  error = '';
  id = '';

  constructor(
    private fb: FormBuilder,
    private employeService: EmployeService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      fullname: ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s\-']+$/)]],
      email:    ['', [Validators.required, Validators.email]],
      password: ['']
    });
  }

 ngOnInit(): void {
  this.id = this.route.snapshot.paramMap.get('id')!;
  this.employeService.getById(this.id).subscribe({
    next: (emp) => {
      this.error = ''; // ← vider l'erreur précédente
      this.form.patchValue({
        fullname: emp.fullname ,  // ← essayer tous les cas
        email:    emp.email || '',
        password: ''
      });
      this.loadingData = false;
    },
    error: (err) => {
      this.error = err.error?.message || 'Employé introuvable';
      this.loadingData = false;
    }
  });
}

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;

    const payload: any = {
      fullname: this.form.value.fullname,
      email:    this.form.value.email
    };

    // N'envoyer le mot de passe que s'il est renseigné
    if (this.form.value.password) {
      payload.password = this.form.value.password;
    }

    this.employeService.update(this.id, payload).subscribe({
      next: () => this.router.navigate(['/employes']),
      error: (err) => {
        this.error = err.error?.message || 'Erreur lors de la mise à jour';
        this.loading = false;
      }
    });
  }
}