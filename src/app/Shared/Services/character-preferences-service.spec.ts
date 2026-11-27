import { TestBed } from '@angular/core/testing';
import { CharacterPreferencesService } from './character-preferences-service';

describe('CharacterPreferencesService', () => {
  let service: CharacterPreferencesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CharacterPreferencesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
