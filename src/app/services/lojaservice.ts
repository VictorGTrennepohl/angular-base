import { Injectable, inject } from '@angular/core';
import { LojaModel } from '../Models/lojaModel';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LojaService {
  private http = inject(HttpClient);
  private base = 'http://localhost:8080/lojas';
  private lojas: LojaModel[] = [];

  listar(): Observable<LojaModel[]> {
    return this.http.get<LojaModel[]>(`${this.base}/listar`).pipe(catchError(this.handle));
  }

  adicionar(loja: LojaModel): Observable<LojaModel>{
    return this.http.post<LojaModel>(`${this.base}/salvar`, loja)
    .pipe(catchError(this.handle));
  }

  remover(id: string): Observable<string>{
    return this.http.post(`${this.base}/apagar/${id}`, null,
    {responseType: 'text'}).pipe(catchError(this.handle));
  }

  editar(id: string, loja: LojaModel): Observable<LojaModel>{
    return this.http.post<LojaModel>(`${this.base}/editar/${id}`, loja)
    .pipe(catchError(this.handle));
  }

  private handle(err: HttpErrorResponse){
    const msg = err.error?.message || err.error?.erro || err.message || 'Erro inesperado';
    return throwError( () => new Error(msg) );
  }

  // adicionar(nome: string, cnpj: string, telefone: string, endereco: string): LojaModel{
  //   const novo: LojaModel = {id: this.nextId++, nome, cnpj, telefone, endereco};
  //   this.lojas.push(novo);
  //   return novo;
  // }

  // remover(id: number): void{
  //   this.lojas = this.lojas.filter(p => p.id !== id);
  // }

}
