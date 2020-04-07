import { Component, OnInit, Input, HostListener } from '@angular/core';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { timeout } from 'rxjs/operators';

@Component({
  selector: 'app-fullscreen-image-viewer',
  templateUrl: './fullscreen-image-viewer.component.html',
  styleUrls: ['./fullscreen-image-viewer.component.css']
})
export class FullscreenImageViewerComponent implements OnInit {
  @Input() images: string[];
  @Input() propertyID: string[];
  @Input() selectedIndex = 0;
  public isOpen = false;
  isVisible = false;
  faTimes = faTimes;
  constructor() { }

  ngOnInit(): void {
  }

  public selectImage = (index: number) => this.selectedIndex = index;
  public open = () => {
    this.isOpen = true;
    setTimeout(() => this.isVisible = true, 1);
  }

  public close = () => {
    this.isVisible = false;
    setTimeout(() => this.isOpen = false, 500);
  }

  @HostListener('document:keydown.escape', ['$event'])
  handleKeyboardEvent = () => this.close()
}
