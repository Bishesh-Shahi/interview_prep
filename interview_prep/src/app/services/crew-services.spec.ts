import { TestBed } from '@angular/core/testing';

import { CrewServices } from './crew-services';

describe('CrewServices', () => {
  let service: CrewServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrewServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
