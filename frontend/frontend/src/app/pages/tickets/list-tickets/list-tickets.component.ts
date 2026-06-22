import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { TicketService } from '../../../core/services/ticket.service';

@Component({
  selector: 'app-list-tickets',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './list-tickets.component.html',
  styleUrls: ['./list-tickets.component.scss']
})
export class ListTicketsComponent implements OnInit {

  tickets: any[] = [];
  user: any;

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    // Récupérer l'utilisateur connecté depuis localStorage
    this.user = JSON.parse(localStorage.getItem('user') || '{}');

    if (this.user?.role === 'technicien' || this.user?.role === 'employe') {
      // Technicien : seulement ses tickets assignés
      this.ticketService.getMesTickets().subscribe({
        next: (data) => this.tickets = data,
        error: (err) => console.error(err)
      });
    } else {
      // Admin : tous les tickets
      this.ticketService.getAll().subscribe({
        next: (data) => this.tickets = data,
        error: (err) => console.error(err)
      });
    }
  }

  delete(id: string) {
    if (confirm('Confirmer la suppression ?')) {
      this.ticketService.delete(id).subscribe(() => {
        this.tickets = this.tickets.filter(t => t._id !== id);
      });
    }
  }
}