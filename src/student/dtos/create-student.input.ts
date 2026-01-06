import { Field, InputType } from '@nestjs/graphql';
import { MinLength } from 'class-validator';

@InputType()
export class CreateStudentInput {
  @MinLength(5)
  @Field()
  firstName: string;

  @Field()
  lastName: string;
}
