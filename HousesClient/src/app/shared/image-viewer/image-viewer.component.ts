import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-image-viewer',
  templateUrl: './image-viewer.component.html',
  styleUrls: ['./image-viewer.component.css']
})

export class ImageViewerComponent implements OnInit {
  @Input() images: string[];
  @Input() propertyID: string[];
  currentImageIndex = 0;
  nextImageIndexs = [1, 2, 3];
  constructor() { }

  ngOnInit(): void {
  }
  public selectImage = (index) => this.currentImageIndex = index;

  public allImagesMouseDown = () => {

  }

  public allImagesDrag = () => {

  }
}
