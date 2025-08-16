import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,        // <-- composant autonome
  imports: [CommonModule],  // <-- Ajoute CommonModule pour ngSwitch
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  username = localStorage.getItem("user");
  selectedPage: 'cadeaux' | 'conseil' | 'signalement' = 'cadeaux';

  logout() { 
    localStorage.removeItem('user'); // ou autre gestion de session
  // retourne vers la page login
  window.location.href = '/';
    console.log('Déconnexion'); }

  selectPage(page: 'cadeaux' | 'conseil' | 'signalement') {
    this.selectedPage = page;
  }
}
