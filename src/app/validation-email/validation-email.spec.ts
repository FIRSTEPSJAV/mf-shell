import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidationEmail } from './validation-email';

describe('ValidationEmail', () => {
  let component: ValidationEmail;
  let fixture: ComponentFixture<ValidationEmail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidationEmail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidationEmail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
