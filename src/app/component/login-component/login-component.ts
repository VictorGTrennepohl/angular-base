import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login-component',
  imports: [RouterLink, FormsModule, CommonModule],
  standalone: true,
  templateUrl: './login-component.html',
  styleUrl: './login-component.css'
})
export class LoginComponent {
  username: string = "";
  password: string = "";
  errorMessage: string = "";

  // admin fixo
  private adminUser = "admin";
  private adminPass = "1234";

  constructor(private router: Router) {}

  login() {
    if (this.username === this.adminUser && this.password === this.adminPass) {
      // salva no sessionStorage para manter login
      sessionStorage.setItem("logado", "true");

      // redirecionar para a home
      this.router.navigate(['/home']);
      return;
    }

    this.errorMessage = "Usuário ou senha inválidos!";
  }
}
