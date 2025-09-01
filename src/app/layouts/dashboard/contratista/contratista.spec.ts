import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Contratista } from './contratista';

describe('Contratista', () => {
  let component: Contratista;
  let fixture: ComponentFixture<Contratista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contratista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Contratista);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
