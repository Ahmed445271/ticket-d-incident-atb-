import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';
import { TechnicienService } from '../../../core/services/technicien.service';

@Component({
  selector: 'app-edit-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './edit-ticket.component.html',
  styleUrls: ['./edit-ticket.component.scss']
})
export class EditTicketComponent implements OnInit {
  user: any;
  id = '';
  techniciens: any[] = [];
  ticket = {
    titre: '',
    description: '',
    priorite: 'moyenne',
    statut: 'ouvert',
    assignedTo: ''
  };

  constructor(
    private ticketService: TicketService,
    private technicienService: TechnicienService,
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService
  ) {
    this.user = this.auth.getUser();
  }

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';

    this.ticketService.getById(this.id).subscribe((data: any) => {
      this.ticket = {
        titre:       data.titre,
        description: data.description,
        priorite:    data.priorite,
        statut:      data.statut,
        assignedTo:  data.assignedTo?._id || data.assignedTo || ''
      };
    });

    // Charger la liste des techniciens si admin
    if (this.user.role === 'admin') {
      this.technicienService.getAll().subscribe({
        next: (data) => this.techniciens = data,
        error: (err) => console.error(err)
      });
    }
  }

  onSubmit(form: any) {
  if (form.invalid) return;

  this.ticketService.update(this.id, this.ticket).subscribe({
    next: () => this.router.navigate(['/tickets']),
    error: (err) => console.error('Erreur:', err)
  });
}
}