import { Component, OnInit, Input } from '@angular/core';
import { faChevronRight, faChevronLeft, faExpandArrowsAlt } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-image-viewer',
  templateUrl: './image-viewer.component.html',
  styleUrls: ['./image-viewer.component.css']
})

export class ImageViewerComponent implements OnInit {
  @Input() images: string[];
  @Input() propertyID: string;
  public viewer = null;
  currentImageIndex = 0;
  nextImageIndexs = [1, 2, 3];
  faChevronRight = faChevronRight;
  faChevronLeft = faChevronLeft;
  faExpandArrowsAlt = faExpandArrowsAlt;
  constructor() { }

  ngOnInit(): void {
  }
  public selectImage = (index: number) => {
    this.currentImageIndex = index;
    this.nextImageIndexs.length = 0;
    for (let i = 0; i < 3; i++) {
      index = this.nextImage(index);
      this.nextImageIndexs.push(index);
    }
  }

  public goToNextImage = () => this.selectImage(this.nextImage(this.currentImageIndex));

  public goToPreviousImage = () => this.selectImage(this.currentImageIndex === 0 ? this.images.length - 1 : this.currentImageIndex - 1);

  private nextImage = (index: number) => this.images[index + 1] === undefined ? 0 : index + 1;
}
