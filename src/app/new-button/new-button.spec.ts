import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewButton } from './new-button';

describe('NewButton', () => {
  let component: NewButton;
  let fixture: ComponentFixture<NewButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
