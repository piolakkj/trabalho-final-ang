import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-cidade',
  standalone: true,
  imports: [],
  templateUrl: `./cidade-nome.html`,
  styleUrl: './cidade-nome.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class cidadeNome { 
  
}
