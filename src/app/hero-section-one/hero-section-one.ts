import { Component } from '@angular/core';
import { NewButton } from '../new-button/new-button';
import { InprogressButton } from '../inprogress-button/inprogress-button';
import { CompletedButton } from '../completed-button/completed-button';
import { ClearButton } from '../clear-button/clear-button';

@Component({
  selector: 'app-hero-section-one',
  standalone: true,
  imports: [NewButton,InprogressButton,CompletedButton,ClearButton],
  templateUrl: './hero-section-one.html',
  styleUrl: './hero-section-one.css',
})
export class HeroSectionOne {

}
