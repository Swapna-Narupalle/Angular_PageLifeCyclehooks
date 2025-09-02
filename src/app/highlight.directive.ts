import { style } from '@angular/animations';
import { Directive, ElementRef, HostBinding, HostListener, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective implements OnInit, OnChanges {

  constructor(private element: ElementRef) { }

  // ngOnInit(){
  //   console.log("From Directive: ", this.element); //elementRef
  //   console.log("From Directive: ", this.element.nativeElement) //actual element
  // }



  // ngOnInit(){
  //   this.element.nativeElement.style.backgroundColor="aqua";
  //   this.element.nativeElement.style.color="deeppink";
  //   this.element.nativeElement.style.fontSize="20Px";
  // }


  @Input('eleColor') eleColor?: string;
  @Input('eleFontSize') eleFontSize?: string;
  @Input('eleBGcolor') eleBGcolor?: string;


  //stage1
  ngOnChanges(changes: SimpleChanges): void {
    // setTimeout(()=>{
    //        this.element.nativeElement.style.color=this.eleColor;
    // },3000)
  }


  //stage2
  ngOnInit() {
    //  this.element.nativeElement.style.backgroundColor=this.eleBGcolor;
    //  this.element.nativeElement.style.color=this.eleColor;
    //  this.element.nativeElement.style.fontSize=this.eleFontSize;
  }


  //property Data binding
  @HostBinding('style.color') elementColor = "red";


  //event databinding
  @HostListener('mouseenter') onMouseEnter() {
    this.element.nativeElement.style.backgroundColor = 'yellow';
    this.elementColor = 'white';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.element.nativeElement.style.backgroundColor = this.eleBGcolor;
    this.elementColor = 'white';
  }







}
