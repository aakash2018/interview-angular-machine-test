import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletedButton } from './completed-button';

describe('CompletedButton', () => {
  let component: CompletedButton;
  let fixture: ComponentFixture<CompletedButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompletedButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompletedButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
