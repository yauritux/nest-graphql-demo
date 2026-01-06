import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { StudentType } from '../student.type';
import { StudentService } from './student.service';
import { CreateStudentInput } from '../dtos/create-student.input';
import { Student } from '../student.entity';

@Resolver(() => StudentType)
export class StudentResolver {
  constructor(private readonly studentService: StudentService) {}

  @Mutation(() => StudentType)
  createStudent(
    @Args('createStudentInput') createStudentInput: CreateStudentInput,
  ) {
    return this.studentService.createStudent(createStudentInput);
  }

  @Query(() => [StudentType])
  students(): Promise<Student[]> {
    return this.studentService.getStudents();
  }

  @Query(() => StudentType)
  student(@Args('id') id: string): Promise<Student | null> {
    return this.studentService.getStudentById(id);
  }
}
