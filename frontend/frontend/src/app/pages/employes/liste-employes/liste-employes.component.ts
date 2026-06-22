import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeService, Employe } from '../../../core/services/employe.service';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-liste-employes',
  standalone: true,
  templateUrl: './liste-employes.component.html',
  styleUrls: ['./liste-employes.component.scss'],
  imports: [CommonModule, RouterModule, NavbarComponent],
})
export class ListeEmployesComponent implements OnInit {
  employes: Employe[] = [];
  loading = true;

  constructor(private employeService: EmployeService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.employeService.getAll().subscribe({
      next: (data) => { this.employes = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  editer(id: string): void {
    this.router.navigate(['/employes/edit', id]);
  }

  supprimer(id: string): void {
    if (confirm('Supprimer cet employé ?')) {
      this.employeService.delete(id).subscribe(() => this.load());
    }
  }
}
