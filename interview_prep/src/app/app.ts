import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './components/card/card';
import { CrewServices } from './services/crew-services';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Card],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  protected readonly title = signal('interview_prep');
  // here
  crewMembers: any[] = [];
  crewService = inject(CrewServices)
  
  ngOnInit(){
    this.crewService.getCrew().subscribe((data) =>{
      this.crewMembers = data;
    })  // here
    
  }
}
//nothing
// do the same thing you were doing before

//define type in service

// now inject crew service here and check if data is loading 

// do know about life cycle hooks?// like ngOnit

// yes

// lets first use lifecycle hooks, to understand what they are

// signals and effects will be next round of exersise
// in which we will rewrite this in version of signals and effects

// first the target is to loop over the data and render cards and 
// and work on card component design


// yes first you need to inject the crew service to this component to use this service
// and then call the the service menthod in ngOnInit of this compnent and .subscribe
