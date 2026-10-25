import {Directive, HostBinding} from '@angular/core';

@Directive({
  selector: 'input[appRainbow]',
  host: {
    '(keyup)': 'newColor()'
  }
})
export class RainbowDirective {
  @HostBinding('style.color')
  color = "blue";
  @HostBinding('style.border-color')
  borderColor = "red";

  randomColor(){
    return '#'+Math.floor(Math.random() * 0xFFFFFF)
      .toString(16)
      .padStart(6, '0');
  }
  newColor(){
    this.color = this.randomColor();
    this.borderColor = this.randomColor();
  }
}
