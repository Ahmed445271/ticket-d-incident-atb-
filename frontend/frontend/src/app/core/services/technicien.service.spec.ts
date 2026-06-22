import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { TicketService } from './ticket.service';

describe('TicketService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });
  });

  it('should be created', () => {
    const service = TestBed.inject(TechnicienService);
    expect(service).toBeTruthy();
  });
});