import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { NgToastComponent } from 'ng-angular-popup';
import { SpinnerComponent } from './components/spinner/spinner.component';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, NgToastComponent, SpinnerComponent],
})
export class AppComponent {
  constructor() {}
}
