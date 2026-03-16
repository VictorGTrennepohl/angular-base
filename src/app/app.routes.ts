import { Routes } from '@angular/router';
import { ProdutoComponent } from './component/produto-component/produto-component';
import { LojaComponent } from './component/loja-component/loja-component';
import { HomeComponent } from './component/home-component/home-component';
import { RecuperarSenhaComponent } from './component/recuperar-senha-component/recuperar-senha-component';
import { LoginComponent } from './component/login-component/login-component';

export const routes: Routes = [
    {path:'', redirectTo:'login', pathMatch: 'full'},
    {path: 'produtos', component: ProdutoComponent},
    {path: 'lojas', component: LojaComponent},
    {path: 'login', component: LoginComponent},
    {path: 'home', component:HomeComponent},
    {path: 'recuperar-senha', component:RecuperarSenhaComponent}

];
