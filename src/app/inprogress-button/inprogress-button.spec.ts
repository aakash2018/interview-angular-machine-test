import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InprogressButton } from './inprogress-button';

describe('InprogressButton', () => {
  let component: InprogressButton;
  let fixture: ComponentFixture<InprogressButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InprogressButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InprogressButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
