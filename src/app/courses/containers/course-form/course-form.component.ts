import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormGroup, NonNullableFormBuilder, ReactiveFormsModule, UntypedFormArray, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Location } from '@angular/common';
import { CoursesService } from '../../services/courses.service';
import { ActivatedRoute } from '@angular/router';
import { CourseModel } from '../../model/course.model';
import { LessonModel } from '../../model/lesson.model';
import {MatIconModule} from '@angular/material/icon';
import { FormUtilsService } from '../../../shared/form/form-utils.service';


@Component({
  selector: 'app-course-form',              // (opcional) evite ponto no selector
  standalone: true,
  imports: [
    ReactiveFormsModule, MatFormFieldModule, MatInputModule,
    MatCardModule, MatToolbarModule, MatButtonModule,
    MatSelectModule, MatSnackBarModule, MatIconModule
  ],
  templateUrl: './course-form.component.html',
  styleUrl: './course-form.component.scss',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseFormComponent implements OnInit {

  // *** INJEÇÕES ***
  private formBuilder = inject(NonNullableFormBuilder);
  private _snackBar = inject(MatSnackBar);
  
  // *** DECLARAÇÃO DE VARIÁVEIS ***
  form!: FormGroup; // "!" permite que declare a variável sem precisar inicializar imediatamente

  // *** CONSTRUTOR ***
  constructor(
    private coursesService: CoursesService,
    private location: Location,
    private route: ActivatedRoute,
    public formUtils: FormUtilsService
  ) {}

  // *** LIFE CICLES ***
  ngOnInit() {
    const course: CourseModel = this.route.snapshot.data['course'];  // pegando variável 'course' do course-resolver

    // Carrega form
    this.form = this.formBuilder.group({ 
      _id: [course._id],  // Campo escondido (não será renderizado). Usado para distinguir a ação de criação ou edição de course
      name: [course.name, [Validators.required, Validators.minLength(5), Validators.maxLength(10)]],
      category: [course.category, Validators.required],
      lessons: this.formBuilder.array(this.retrieveLessons(course), Validators.required)
    });
  }

  // *** MÉTODOS ***
  private retrieveLessons(course: CourseModel) {
    const lessons = []; // lista 'lessons'

    // Há 2 opções (de acordo com o Resolver). Qdo houver lessons > 0 e vazio.
    if (course?.lessons) {
      // Se existir lesson (vamos iterar o array de lesson)
      course.lessons.forEach(
        lesson => lessons.push(this.createLesson(lesson)) // aqui retornamos um array de formgroup
      );
    } else {
      // Cria uma lesson
      lessons.push(this.createLesson());
    }
    return lessons;
  }

  private createLesson(lesson: LessonModel = {_id: '', name: '', youtubeUrl: ''}) {
    return this.formBuilder.group({
      id: [lesson._id],
      name: [lesson.name, [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      youtubeUrl: [lesson.youtubeUrl, [Validators.required, Validators.minLength(10), Validators.maxLength(11)]]
    })
  }

  getLessonsFormArray() {
    return (<UntypedFormArray>this.form.get('lessons'))?.controls;
  }

  addNewLesson() {
    const lessons = this.form.get('lessons') as UntypedFormArray; // forçando tipagem
    lessons.push(this.createLesson());
  }

  removeLesson(index: number) {
    const lessons = this.form.get('lessons') as UntypedFormArray; // forçando tipagem
    lessons.removeAt(index);
  }

  onSubmit() {
    if (this.form.valid) { 
      const payload = this.form.getRawValue(); // getRawValue() retorna { name: string; category: string }
      this.coursesService.save(payload).subscribe({
        next: () => this.onSuccess(),
        error: () => this.onError()
      });
    } else {
      this.formUtils.validadeAllFormFields(this.form);
    }
  }

  onCancel() { 
    this.location.back(); 
  }

  private onSuccess() {
    this._snackBar.open('Curso salvo com sucesso', '', { duration: 2000 });
    this.onCancel();
  }
  
  private onError() {
    this._snackBar.open('Erro ao salvar curso', '', { duration: 2000 });
  }

}
