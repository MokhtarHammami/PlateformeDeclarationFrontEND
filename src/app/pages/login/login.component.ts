import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // Modules nécessaires
  templateUrl: './login.component.html', // template séparé
  styleUrls: ['./login.component.css']   // styles séparés
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    if (this.username === 'admin' && this.password === 'admin') {
            localStorage.setItem('user', this.username); // sauvegarder user
         this.router.navigate(['/home']);
    } else {
      alert('Identifiant ou mot de passe incorrect');
    }
  }
}
