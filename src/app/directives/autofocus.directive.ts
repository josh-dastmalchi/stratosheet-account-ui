import { AfterViewInit, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[autofocus]',
  standalone: true,
})
export class AutofocusDirective implements AfterViewInit {
  private host = inject(ElementRef);


  ngAfterViewInit() {
    if (document.activeElement !== this.host.nativeElement) {
      this.host.nativeElement.focus();
    }
  }
}
