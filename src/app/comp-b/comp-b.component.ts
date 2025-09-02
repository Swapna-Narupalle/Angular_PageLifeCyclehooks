import { Component } from '@angular/core';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent {

stuName="Swapna";

collegeName="KSRMCE";

joiningDate=new Date();

collegeFee: number = 200000;

aboutCollege="K.S.R.M. stands for Kandula Srinivasa Reddy Memorial College of Engineering, established in 1980.";
isExpanded: boolean = false;

btnExpandclick(event: Event) {
  event.preventDefault(); // to stop page jump
  this.isExpanded = !this.isExpanded;
}

}
