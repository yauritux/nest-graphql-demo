import { Injectable } from '@nestjs/common';
import { CreateStudentInput } from '../dtos/create-student.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from '../student.entity';
import { Repository } from 'typeorm';
import { In } from 'typeorm';
import { v4 as uuid } from 'uuid';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async createStudent(
    createStudentInput: CreateStudentInput,
  ): Promise<Student> {
    const { firstName, lastName } = createStudentInput;

    const student = this.studentRepository.create({
      id: uuid(),
      firstName,
      lastName,
    });

    return await this.studentRepository.save(student);
  }

  async getStudents(): Promise<Student[]> {
    return await this.studentRepository.find();
  }

  async getStudentById(id: string): Promise<Student | null> {
    return await this.studentRepository.findOne({ where: { id } });
  }

  async getManyStudents(studentIds: string[]): Promise<Student[]> {
    const result = await this.studentRepository.find({
      where: {
        id: { $in: studentIds },
      } as any,
    });
    return result;
  }
}
