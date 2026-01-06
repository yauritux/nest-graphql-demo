import {
  Args,
  Mutation,
  Parent,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';

import { LessonType } from '../lesson.type';
import { Lesson } from '../lesson.entity';
import { LessonService } from './lesson.service';
import { CreateLessonInput } from '../dtos/create-lesson.input';
import { AssignStudentsToLessonInput } from '../dtos/assign-students-to-lesson.input';
import { StudentService } from 'src/student/providers/student.service';
import { Student } from 'src/student/student.entity';

@Resolver(() => LessonType)
export class LessonResolver {
  constructor(
    private readonly lessonService: LessonService,
    private readonly studentService: StudentService,
  ) {}

  @Query(() => LessonType)
  lesson(@Args('id') id: string): Promise<Lesson | null> {
    return this.lessonService.getLessonById(id);
  }

  @Query(() => [LessonType])
  lessons(): Promise<Lesson[]> {
    return this.lessonService.getLessons();
  }

  @Mutation(() => LessonType)
  createLesson(
    @Args('createLessonInput') createLessonInput: CreateLessonInput,
  ) {
    return this.lessonService.createLesson(createLessonInput);
  }

  @Mutation(() => LessonType)
  assignStudentsToLesson(
    @Args('assignStudentToLessonInput')
    assignStudentsToLessonInput: AssignStudentsToLessonInput,
  ) {
    const { lessonId, studentIds } = assignStudentsToLessonInput;

    return this.lessonService.assignStudentsToLesson(lessonId, studentIds);
  }

  @ResolveField()
  async students(@Parent() lesson: Lesson): Promise<Student[]> {
    return this.studentService.getManyStudents(lesson.students);
  }
}
