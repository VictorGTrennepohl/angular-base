import { Component, inject } from '@angular/core';
import { ProdutoService } from '../../services/produtoservice';
import { ProdutoModel } from '../../Models/produtoModel';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produto-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './produto-component.html',
  styleUrl: './produto-component.css'
})
export class ProdutoComponent {
  private service = inject(ProdutoService);

  produtos: ProdutoModel[]=[];
  novoNome = '';
  novoPreco = '';
  novaDescricao = '';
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
          this.produtos = d;
          this.loading = false;
        },
        error: e => {
          this.erro = e.message;
          this.loading = false;
        }
      })
  }

  
  // adicionar(){
  //   const nome= this.novoNome.trim();
  //   const preco= this.novoPreco;
  //   const descricao= this.novaDescricao.trim();
  //   if(!nome) return;
  //   this.service.adicionar(nome, preco, descricao);
  //   this.novoNome ='';
  //   this.novoPreco = 0;
  //   this.carregar();
  // }

  // remover(id: number){
  //   this.service.remover(id);
  //   this.carregar();
  // }

}
