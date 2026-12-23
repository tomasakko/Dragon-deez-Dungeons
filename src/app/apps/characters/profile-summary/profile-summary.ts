import { Component, computed, input } from '@angular/core';
import type { QuestionnaireResult } from '../domain/questionnaire';

/** What the questionnaire led to: the character's facts and the answers behind them. */
@Component({
  selector: 'app-profile-summary',
  templateUrl: './profile-summary.html',
  styleUrl: './profile-summary.css',
})
export class ProfileSummary {
  readonly profile = input.required<QuestionnaireResult>();

  protected readonly facts = computed(() => {
    const p = this.profile();
    return [
      { label: 'Species', value: p.lineage ? `${p.species} (${p.lineage})` : p.species },
      { label: 'Background', value: p.background },
      { label: 'Class build', value: p.build },
      { label: 'Gender', value: p.gender },
      { label: 'Age', value: p.age },
      { label: 'Alignment', value: p.alignment },
    ];
  });
}
