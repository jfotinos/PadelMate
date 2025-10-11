import { Component, computed, Input } from '@angular/core';

@Component({
  selector: 'app-donut-stats',
  imports: [],
  templateUrl: './donut-stats.html',
  styleUrl: './donut-stats.scss'
})
export class DonutStats {
  @Input() value = 0;
  @Input() size = 200;
  @Input() stroke = 18;
  @Input() label = 'Victorias';

  r = computed(() => this.size / 2);
  innerR = computed(() => (this.size - this.stroke) / 2);
  circumference = computed(() => 2 * Math.PI * this.innerR());
  dash = computed(() => `${(this.value / 100) * this.circumference()} ${this.circumference()}`);

  percent = computed(() => Math.round(this.value));
}
