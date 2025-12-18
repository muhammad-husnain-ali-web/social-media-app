import { IsEmail, IsString, Matches, MaxLength, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString()
    @MinLength(2, { message: 'Name must be at least 2 character long' })
    name: string;

    @IsEmail({}, { message: 'Email must be valid' })
    email: string;

    @IsString()
    @MinLength(3, { message: 'Username must be at least 2 characters long' })
    @MaxLength(10, { message: 'Username must be at most 10 characters long' })
    @Matches(/^\S+$/, { message: 'Username must not contain spaces' })
    username: string;


    @IsString()
    password: string
}
