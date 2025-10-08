import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CourseModel } from '../model/course.model';
import { delay, first, take, tap } from 'rxjs';
import { CoursePageModel } from '../model/course-page.model';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  private readonly API = 'api/courses';
  
  constructor(private httpClient: HttpClient) { }

  list(page = 0, pageSize = 10) {
    console.log("GET list Course")
    return this.httpClient.get<CoursePageModel>(this.API, { params: { page, pageSize } }) /* paginação */
      .pipe(
        first(), /* Assim que o servidor der a resposta finaliza a inscrição nessa origem de dados. Poderia usar "take(1)" também */
        // delay(1000), /* Apenas para teste */
        tap(courses => console.log(courses))
      );
  }

  loadById(id: string) {
    return this.httpClient.get<CourseModel>(`${this.API}/${id}`);
  }

  save(record: Partial<CourseModel>) {
    // Se já existe, faz update
    if (record._id) {
      console.log("Update")
      return this.update(record);
    }

    // Se novo, faz create
    console.log("create");
    return this.create(record);
  }

  private create(record: Partial<CourseModel>) {
    return this.httpClient.post<CourseModel>(this.API, record)
      .pipe(first());
  }

  private update(record: Partial<CourseModel>) {
    return this.httpClient.put<CourseModel>(`${this.API}/${record._id}`, record)
      .pipe(first());
  }

  remove(id: string) {
    return this.httpClient.delete(`${this.API}/${id}`)
      .pipe(first());
  }

}
