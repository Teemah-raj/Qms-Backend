import { ApiProperty } from "@nestjs/swagger";
import { IsDate, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateQueueDto {
  @ApiProperty()
  @IsNumber()
  queueNumber: number;

  @ApiProperty()
  @IsDate()
  queueDate: Date;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  departmentId: string;
}
