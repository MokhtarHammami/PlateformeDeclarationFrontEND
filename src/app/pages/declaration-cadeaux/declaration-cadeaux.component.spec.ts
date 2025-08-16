import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeclarationCadeauxComponent } from './declaration-cadeaux.component';

describe('DeclarationCadeauxComponent', () => {
  let component: DeclarationCadeauxComponent;
  let fixture: ComponentFixture<DeclarationCadeauxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DeclarationCadeauxComponent]
    });
    fixture = TestBed.createComponent(DeclarationCadeauxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
