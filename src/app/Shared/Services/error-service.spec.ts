// EDIT SERVICE UNIT TESTS (edit-service.spec.ts):

import { TestBed } from '@angular/core/testing';
import { ErrorService } from './error-service';

describe('ErrorService', () => {
  let service: ErrorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErrorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
