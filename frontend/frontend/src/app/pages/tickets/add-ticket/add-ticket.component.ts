import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-add-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './add-ticket.component.html',
  styleUrls: ['./add-ticket.component.scss']
})
export class AddTicketComponent {
  user: any;
  ticket = {
    titre: '',
    description: '',
    priorite: 'moyenne',
    statut: 'ouvert'   // statut par défaut toujours ouvert pour employé
  };

  constructor(
    private ticketService: TicketService,
    private router: Router,
    private auth: AuthService
  ) {
    this.user = this.auth.getUser();
  }

  onSubmit() {
     const onlyLetters = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
  const titre = (this.ticket?.titre ?? '').trim();
   const description = (this.ticket?.description ?? '').trim();

  if (!onlyLetters.test(titre)) {
    alert("Le titre doit contenir uniquement des lettres (pas de chiffres).");
    return;
  }
  if (!onlyLetters.test(description)) {
    alert("La description doit contenir uniquement des lettres (pas de chiffres).");
    return;
  }

    this.ticketService.create(this.ticket).subscribe({
      next: () => this.router.navigate(['/tickets']),
      error: (err) => console.error('Erreur:', err)
    });
  }
}
