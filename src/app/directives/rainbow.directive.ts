import {Directive, signal} from '@angular/core';

@Directive({
  selector: 'input[appRainbow]',
  host:{
    '[style.color]': 'color()',
    '[style.border-color]': 'borderColor()',
    '(keyup)': 'color.set(randomColor()); borderColor.set(randomColor());'

  }
})
export class RainbowDirective {
  color = signal("#000000");
  borderColor = signal("#000000");

  randomColor(){
    return '#' + Math.floor(Math.random()*0xFFFFFF).toString(16).padStart(6, '0');
  }
}
