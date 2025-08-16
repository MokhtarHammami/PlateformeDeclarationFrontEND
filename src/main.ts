import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';
import { DeclarationCadeauxComponent } from './app/pages/declaration-cadeaux/declaration-cadeaux.component';
import { DemandeConseilsComponent } from './app/pages/demande-conseils/demande-conseils.component';
import { SignalementsComponent } from './app/pages/signalements/signalements.component';
import { LoginComponent } from './app/pages/login/login.component';
import { HomeComponent } from './app/pages/home/home.component';

const routes: Routes = [
  { path: '', component: LoginComponent },       // <-- page de login par défaut
    { path: 'home', component: HomeComponent },

  { path: 'cadeaux', component: DeclarationCadeauxComponent },
  { path: 'conseil', component: DemandeConseilsComponent },
  { path: 'signalement', component: SignalementsComponent }
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
});