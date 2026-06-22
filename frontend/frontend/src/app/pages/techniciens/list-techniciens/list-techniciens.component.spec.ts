import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTechniciensComponent } from './list-techniciens.component';

describe('ListTechniciensComponent', () => {
  let component: ListTechniciensComponent;
  let fixture: ComponentFixture<ListTechniciensComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListTechniciensComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListTechniciensComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
