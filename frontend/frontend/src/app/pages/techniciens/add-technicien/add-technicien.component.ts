import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { TechnicienService } from '../../../core/services/technicien.service';

@Component({
  selector: 'app-add-technicien',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent],
  templateUrl: './add-technicien.component.html',
  styleUrl: './add-technicien.component.scss'
})
export class AddTechnicienComponent {

  submitted = false;

  technicien = {
    fullname: '',
    email: '',
    password: '',
    phone: '',
    specialite: '',
    role: 'technicien',
    statut: 'disponible'
  };

  constructor(
    private technicienService: TechnicienService,
    private router: Router
  ) {}

  onSubmit() {
  this.submitted = true;

  if (!this.technicien.fullname || !this.technicien.email ||
      !this.technicien.password || !this.technicien.specialite) {
    alert('Veuillez remplir tous les champs obligatoires.');
    return;
  }

  // sécurité statut
  if (this.technicien.statut === 'occupé') this.technicien.statut = 'occupe';

  this.technicienService.create(this.technicien).subscribe({
    next: () => this.router.navigate(['/techniciens']),
    error: (err) => {
      console.error('Erreur:', err);
      alert(err?.error?.error || err?.error?.message || 'Erreur lors de la création');
    }
  });
}
}