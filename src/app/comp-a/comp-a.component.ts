import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, ContentChild, DoCheck, ElementRef, Input, OnChanges, OnDestroy, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent implements
 OnChanges, OnInit, AfterViewInit, AfterContentInit,
OnDestroy, AfterContentChecked, AfterViewChecked, DoCheck
 {


  constructor() {
    console.log('consutiror is loaded');
  }



  @Input('name') eName:any;
  //suitbale palce to handle the input values from the parent.
  ngOnChanges(changes:any):void{
    console.log(changes);
    //console.log(this.eName);
    //this.eName=this.eName + " " +"Reddy";

    if(this.eName=="Swapna"){
      this.eName=this.eName + " " +"Reddy"
    }
    else{
      this.eName="Mounika Reddy";
    }
  }



  data:any=[];
      //subscribes , Data init  , when its loading>>>>>>>>>>>>>
    ngOnInit():void{
        let numbers=[1, 2, 3];
        this.data.push(...numbers);
    }



  @ContentChild('para1') para1!:ElementRef;
  ngAfterContentInit(){
  setInterval(()=>{
        this.para1.nativeElement.style.color=' rgb(216, 112, 216)';
        this.para1.nativeElement.style.backgroundColor = 'aqua';
        this.para1.nativeElement.style.fontSize = '20px';

        //this.collegeName="KSRM College of Engineering";
        
      },2000)
  }



  @ViewChild('para') para!:ElementRef;

  collegeName="KSRMCE";
  //if you want to get the value of element this is best place
  //or if you try to update the elements which are configured by the viewchild
     ngAfterViewInit(): void {
      setInterval(()=>{
        this.para.nativeElement.style.color=' rgb(216, 112, 216)';
        this.para.nativeElement.style.backgroundColor = 'aqua';
        this.para.nativeElement.style.fontSize = '20px';

        this.collegeName="KSRM College of Engineering";
        
      },3000)
    }



    // ngOnInit *

  //unsubscribe or data related kill
  ngOnDestroy(): void {}

  // //observable

  //your view child is uppdated
  ngAfterViewChecked(): void {

  }

  //your content is updated
  ngAfterContentChecked(): void {

  }

  //20 elements
  //if you update anything in component
  ngDoCheck(): void {

  }
}
