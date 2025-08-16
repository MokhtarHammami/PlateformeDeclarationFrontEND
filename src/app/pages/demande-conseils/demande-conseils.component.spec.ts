import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeConseilsComponent } from './demande-conseils.component';

describe('DemandeConseilsComponent', () => {
  let component: DemandeConseilsComponent;
  let fixture: ComponentFixture<DemandeConseilsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DemandeConseilsComponent]
    });
    fixture = TestBed.createComponent(DemandeConseilsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
