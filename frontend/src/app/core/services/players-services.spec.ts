import { TestBed } from '@angular/core/testing';

import { PlayersServices } from './players-services';

describe('PlayersServices', () => {
  let service: PlayersServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlayersServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
