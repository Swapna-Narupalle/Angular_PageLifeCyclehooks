import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  empName="Swapna";

  constructor(){
    setTimeout(()=>{
       this.empName="Mounika";
    },4000)
  }

  

}
