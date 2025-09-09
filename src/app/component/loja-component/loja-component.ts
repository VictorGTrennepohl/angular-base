import { Component, inject } from '@angular/core';
import { LojaService } from '../../services/lojaservice';
import { LojaModel } from '../../Models/lojaModel';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-loja-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './loja-component.html',
  styleUrl: './loja-component.css'
})
export class LojaComponent {
  private service = inject(LojaService);

  lojas: LojaModel[]=[];
  novoNome = '';
  novoCnpj = '';
  novoTelefone = '';
  novoEndereco = '';
  erro = '';

  loading = false;


  ngOnInit(){
    this.carregar();
  }

  carregar(){
    this.loading = true;
    this.service.listar()
    //Faz a inscrição para reagir ao resultado do Observable
      .subscribe({//o -d- é so identificação, pode usar outra forma
        next: d => {
          this.lojas = d;
          this.loading = false;
        },
        error: e => {
          this.erro = e.message;
          this.loading = false;
        }
      })  }

  // adicionar(){
  //   const nome= this.novoNome.trim();
  //   const cnpj= this.novoCnpj.trim();
  //   const telefone= this.novoTelefone.trim();
  //   const endereco= this.novoEndereco.trim();
  //   if(!nome) return;
  //   this.service.adicionar(nome, cnpj, telefone, endereco);
  //   this.novoNome ='';
  //   this.novoCnpj = '';
  //   this.novoTelefone = '';
  //   this.novoEndereco = '';
  //   this.carregar();
  // }

  // remover(id: number){
  //   this.service.remover(id);
  //   this.carregar();
  // }

}
