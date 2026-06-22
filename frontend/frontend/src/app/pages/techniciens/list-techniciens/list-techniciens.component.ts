import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { TechnicienService } from '../../../core/services/technicien.service';

@Component({
  selector: 'app-list-techniciens',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './list-techniciens.component.html'
})
export class ListTechniciensComponent implements OnInit {
  techniciens: any[] = [];

  constructor(private technicienService: TechnicienService) {}

  ngOnInit() {
    this.technicienService.getAll().subscribe(data => this.techniciens = data);
  }

  delete(id: string) {
    if (confirm('Supprimer ce technicien ?')) {
      this.technicienService.delete(id).subscribe(() => {
        this.techniciens = this.techniciens.filter(t => t._id !== id);
      });
    }
  }
}