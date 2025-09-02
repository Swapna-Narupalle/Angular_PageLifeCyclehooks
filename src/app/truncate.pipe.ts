import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate'
})
export class TruncatePipe implements PipeTransform {

  // transform(value: unknown, ...args: unknown[]): unknown {
  //   return null;
  // }


  transform(value: string, limit:number = 7, substring:string) {
   console.log("value is           ", value);

   if(value.length >= limit){
    value = value.slice(0, limit) + ("...").concat(substring);
   }
   return value;
  }

}
