import { AfterViewInit, ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './customers';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent],
})
export class Home implements AfterViewInit {
  protected readonly data = DATA;
  private readonly grid = viewChild.required(IgxGridComponent);

  public ngAfterViewInit() {
    this.grid().columns[2].selected = true;
  }
}
