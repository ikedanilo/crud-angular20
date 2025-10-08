import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { CourseModel } from '../../model/course.model';
import { CoursesService } from '../../services/courses.service';
import { catchError, Observable, of, tap } from 'rxjs';

import { CommonModule } from '@angular/common';
import { AppMaterialModule } from '../../../shared/app-material/app-material-module';
import { MatDialog } from '@angular/material/dialog';
import { ErrorDialogComponent } from '../../../shared/components/error-dialog/error-dialog.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursesListComponent } from '../../components/courses-list/courses-list.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmationDialogComponent } from '../../../shared/confirmation-dialog/confirmation-dialog.component';
import { CoursePageModel } from '../../model/course-page.model';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-courses',
  imports: [AppMaterialModule, CommonModule, CoursesListComponent, MatPaginatorModule],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.scss',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoursesComponent { 

  readonly dialog = inject(MatDialog);
  private _snackBar = inject(MatSnackBar);

  courses$: Observable<CoursePageModel> | null = null; // Observable de CourseModel
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  pageIndex = 0;
  pageSize = 10;
  totalElements = 0;

  constructor(
    private coursesService: CoursesService,
    private router: Router,
    private route: ActivatedRoute //Usado para pegar a rota
  ) {
      this.refresh();
  }

  onError(errorMsg: string) {
    this.dialog.open(ErrorDialogComponent, { data: errorMsg });
  }
  
  ngOnInit(): void {}

  onAdd() {
    this.router.navigate(['new'], { relativeTo: this.route });
  }

  onEdit(course: CourseModel) {
    this.router.navigate(['edit', course._id], { relativeTo: this.route }); // '_id' é do dado (curso) que foi pego como evento
  }

  onRemove(course: CourseModel) {

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: 'Tem certeza que deseja remover esse curso?',
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      
      if (result) {
        this.coursesService.remove(course._id).subscribe({
          next: () => {
            this._snackBar.open('Curso removido com sucesso', 'X', {
              duration: 2000,
              verticalPosition: 'top',
              horizontalPosition: 'center'
            });
            this.refresh();
          },
          error: () => this.onError('Erro ao remover cursos.')
        });
      }
    });

  }

  refresh(pageEvent: PageEvent = { pageIndex: 0, pageSize: 10, length: 0 }) {
    this.courses$ = this.coursesService.list(pageEvent.pageIndex, pageEvent.pageSize) /* paginação */
      .pipe(
        tap(() => {
          this.pageIndex = pageEvent.pageIndex;
          this.pageSize = pageEvent.pageSize;
        })
      )
      .pipe(
        catchError(() => {
          this.onError("Erro ao carregar a lista cursos.");
          return of({ courses: [], totalElements: 0, totalPages: 0 });
        })
      );
  }

}
