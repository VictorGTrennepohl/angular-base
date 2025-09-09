import { TestBed } from '@angular/core/testing';

import { ProdutoService } from './produtoservice';

describe('Produtoservice', () => {
  let service: ProdutoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProdutoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
