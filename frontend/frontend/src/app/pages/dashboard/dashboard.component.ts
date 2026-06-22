import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { TicketService } from '../../core/services/ticket.service';
import { TechnicienService } from '../../core/services/technicien.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalTickets = 0;
  totalTechniciens = 0;
  ticketsOuverts = 0;
  ticketsEnCours = 0;
  ticketsResolus = 0;
  techniciensDispo = 0;
  techniciensOccupes = 0;

  constructor(
    private ticketService: TicketService,
    private technicienService: TechnicienService
  ) {}

  ngOnInit() {
    this.ticketService.getAll().subscribe((tickets: any[]) => {
      this.totalTickets = tickets.length;
      this.ticketsOuverts   = tickets.filter(t => t.statut === 'ouvert').length;
      this.ticketsEnCours   = tickets.filter(t => t.statut === 'en cours').length;
      this.ticketsResolus   = tickets.filter(t => t.statut === 'résolu').length;
    });

    this.technicienService.getAll().subscribe((techs: any[]) => {
      this.totalTechniciens    = techs.length;
      this.techniciensDispo    = techs.filter(t => t.statut === 'disponible').length;
      this.techniciensOccupes = techs.filter(t => t.statut === 'occupe' || t.statut === 'occupé').length;
    });
  }
}
