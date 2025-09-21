import { Component, EventEmitter, Input, Output } from '@angular/core';


import { AppMaterialModule } from '../../../shared/app-material/app-material-module';
import { CategoryPipe } from '../../../shared/pipes/category-pipe';
import { CourseModel } from '../../model/course.model';

@Component({
  selector: 'app-courses-list',
  imports: [AppMaterialModule, CategoryPipe],
  templateUrl: './courses-list.component.html',
  styleUrl: './courses-list.component.scss'
})
export class CoursesListComponent {

  @Input() courses: CourseModel[] = [];
  @Output() add = new EventEmitter(false);
  @Output() edit = new EventEmitter(false);
  @Output() remove = new EventEmitter(false);
  
  readonly displayedColumns = ['name', 'category', 'actions'];

  constructor() {}

  onAdd() {
    this.add.emit(true);
  }

  onEdit(course: CourseModel) {
    this.edit.emit(course);
  }

  onDelete(course: CourseModel) {
    this.remove.emit(course);
  }
}
