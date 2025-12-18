import { IsEmail, IsString,} from "class-validator";

export class loginUserDto {

    @IsString()
    emailOrUsername: string;

    @IsString()
    password: string

}
