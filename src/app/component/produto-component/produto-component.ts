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

  editarItem: ProdutoModel | null = null;

  novoNome = '';
  novoPreco = '';
  novoDescricao = '';
  novalojaId = '';
  erro = '';
  sucesso ='';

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

  adicionar(){
    this.erro='';
    const precoNum = Number(this.novoPreco);
    if (!this.novoNome.trim()){
      this.erro = 'Informe o nome';
      return;
    }
    if (!this.novoDescricao.trim()){
      this.erro = 'Informe a descrição';
      return;
    }
    if (Number.isNaN(precoNum) || precoNum < 0){
      this.erro = 'Preço invalido';
      return;
    }
    if (!this.novalojaId.trim()) { 
      this.erro = 'Informe o ID da loja';
      return;
    }

    const payload : ProdutoModel={
      id:'',
      nome: this.novoNome,
      descricao : this.novoDescricao,
      preco: precoNum,
      lojaId: this.novalojaId.trim()
    }

    this.loading = true;
    this.service.adicionar(payload).subscribe({
      next:(p) => {
        this.sucesso = `Produto ${p.nome} salvo com sucesso`
        this.loading = false;
        this.novoNome = '';
        this.novoDescricao = '';
        this.novoPreco='';
        this.novalojaId = '';
        this.carregar();
        setTimeout(() => this.sucesso = '', 3000);
      },
        error:(e) => {
          this.erro = e.message || 'Falha ao salvar o produto'
          this.loading = false;
        }
    })
  }
  remover(id: string){
    this.service.remover(id).subscribe({
      next: (msg: string) => {
        this.sucesso = msg || 'Produto removido com sucesso'
        this.carregar();
        setTimeout(() => this.sucesso = '', 3000);
      },
      error: e => {
        this.erro = e.message || 'Deu ruim';
      }
    })
   }
   editar(){
    if (!this.editarItem?.id){
      return;
    }
    this.loading = true;
    this.service.editar(this.editarItem.id, this.editarItem).subscribe({
      next: result =>{
        if(result){
          this.carregar();
          this.sucesso ='Produto atualizado com sucesso';
          setTimeout(() => this.sucesso = '', 3000);
        }
      },
      error: e =>{
        this.erro = e.message || 'Falha ao editar';
      }
    });
   }
  
  

  // // // // remover(id: number){
  // // // //   this.service.remover(id);
  // // // //   this.carregar();
  // // // // }

}
