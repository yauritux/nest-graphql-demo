import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from './student.entity';
import { StudentService } from './providers/student.service';
import { StudentResolver } from './providers/student.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Student])],
  exports: [StudentService],
  providers: [StudentService, StudentResolver],
})
export class StudentModule {}
