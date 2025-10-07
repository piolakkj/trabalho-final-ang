import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-temperatura',
  standalone: true,
  imports: [],
  templateUrl: `./cidade-temperatura.html`,
  styleUrl: './cidade-temperatura.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class cidadeTemperatura { 
  
}
