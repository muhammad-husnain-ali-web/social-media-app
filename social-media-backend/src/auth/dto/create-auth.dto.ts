import { IsEmail, IsString, Matches, MaxLength, MinLength } from "class-validator";

export class CreateAuthDto {
    @IsString()
    @MinLength(2, { message: 'Name must be at least 2 character long' })
    name: string;
    
    @IsString()
    @MinLength(3, { message: 'Username must be at least 3 characters long' })
    @MaxLength(30, { message: 'Username must be at most 30 characters long' })
    @Matches(/^[a-zA-Z0-9]+$/, { message: 'Username can only contain letters and numbers' })
    username: string;

    @IsEmail({}, { message: 'Email must be valid' })
    email: string;

    @IsString()
    @Matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        { message: 'Password too weak. Must include uppercase, lowercase, number, special character' }
    )
    password: string

    @IsString()
    confirmPassword: string
}
