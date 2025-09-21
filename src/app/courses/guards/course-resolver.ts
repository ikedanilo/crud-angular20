import { ResolveFn } from '@angular/router';
import { CoursesService } from '../services/courses.service';
import { inject } from '@angular/core';
import { CourseModel } from '../model/course.model';

export const courseResolver: ResolveFn<CourseModel> = (route, state) => {

  const coursesService = inject(CoursesService);

  // Se tiver "id" na rota, carrega o dado do id no backend (caso do /edit/:id)
  if (route.params && route.params['id']) {
    return coursesService.loadById(route.params['id']);
  } 

  // Se não, carrega os dados vazio
  return {_id: '', name: '', category: '', lessons: [] };
};
