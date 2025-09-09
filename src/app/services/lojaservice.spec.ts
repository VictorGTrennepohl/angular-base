import { TestBed } from '@angular/core/testing';

import { LojaService } from './lojaservice';

describe('Lojaservice', () => {
  let service: LojaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LojaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
