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

  editarLoja: LojaModel | null = null;

  novoNome = '';
  novoCnpj = '';
  novoTelefone = '';
  novoEndereco = '';
  erro = '';
  sucesso = '';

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

      adicionar(){
        this.erro='';
        if (!this.novoNome.trim()){
          this.erro = 'Informe o nome';
          return;
        }
        if (!this.novoCnpj.trim()){
          this.erro = 'Informe o CNPJ';
          return;
        }
        if (!this.novoEndereco.trim()){
          this.erro = 'Informe o endereço';
          return;
        }
        if (!this.novoTelefone.trim()){
          this.erro = 'Informe o Telefone';
          return;
        }

        const novaLoja: LojaModel = {
          id: '',
          nome: this.novoNome,
          cnpj: this.novoCnpj,
          telefone: this.novoTelefone,
          endereco: this.novoEndereco
        };
    
        this.loading = true;

        this.service.adicionar(novaLoja).subscribe({
          next:(p) => {
            this.sucesso = `Loja ${p.nome} salvo com sucesso`
            this.loading = false;
            this.novoNome = '';
            this.novoCnpj = '';
            this.novoTelefone = '';
            this.carregar();
            setTimeout(() => this.sucesso = '', 3000);
          },
            error:(e) => {
              this.erro = e.message || 'Falha ao salvar a loja'
              this.loading = false;
            }
        })
      }

      remover(id: string){
        this.service.remover(id).subscribe({
          next: (msg: string) => {
            this.sucesso = msg || 'Loja removida com sucesso'
            this.carregar();
            setTimeout(() => this.sucesso = '', 3000);
          },
          error: e => {
            this.erro = e.message || 'Deu ruim';
          }
        })
       }

      editar(){
        if (!this.editarLoja?.id){
          return;
        }
        this.loading = true;
        this.service.editar(this.editarLoja.id, this.editarLoja).subscribe({
          next: result =>{
            if(result){
              this.carregar();
              this.sucesso ='Loja atualizada com sucesso';
              setTimeout(() => this.sucesso = '', 3000);
            }
          },
          error: e =>{
            this.erro = e.message || 'Falha ao editar';
          }
        });
       }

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
