import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { TechnicienService } from '../../../core/services/technicien.service';

@Component({
  selector: 'app-edit-technicien',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './edit-technicien.component.html',
  styleUrls: ['./edit-technicien.component.scss']
})
export class EditTechnicienComponent implements OnInit {
  technicien = {
    fullname: '',
    email: '',
    specialite: '',
    statut: 'disponible'
  };
  id = '';
  submitted = false ;

  constructor(
    private technicienService: TechnicienService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.technicienService.getById(this.id).subscribe((data: any) => {
      this.technicien = {
        fullname:   data.fullname,
        email:      data.email,
        specialite: data.specialite,
        statut:     data.statut
      };
    });
  }

   onSubmit() {
    this.submitted = true; // ✅ Ajoute cette ligne
    this.technicienService.update(this.id, this.technicien).subscribe({
      next: () => this.router.navigate(['/techniciens']),
      error: (err) => console.error('Erreur:', err)
    });
  }
}
