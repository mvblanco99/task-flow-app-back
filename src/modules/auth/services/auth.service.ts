import { Injectable, BadRequestException, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../schemas/user.schema';
import { RegisterUserDto, LoginUserDto } from '../dtos';
import { encryptData, compareData } from '../../common/utils/encryptData';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly jwtService: JwtService,
  ) {}

  async create(createUserDto: RegisterUserDto) {
    const { email, password, name } = createUserDto;

    try {
        const hashedPassword = await encryptData(password);
        
        const user = await this.userModel.create({
            email: email.toLowerCase(),
            name,
            password: hashedPassword
        });

        const token = this.jwtService.sign({ uid: user._id });
        
        return { 
            user: { email: user.email, name: user.name }, 
            token 
        };

    } catch (error) {
        if (error.code === 11000) { 
            throw new ConflictException('Email already exists');
        }
        throw error;
    }
  }

  async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;
    
    const user = await this.userModel.findOne({ email: email.toLowerCase() });

    if (!user) throw new UnauthorizedException('Credentials invalid');

    const isPasswordValid = await compareData(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Credentials invalid');

    const token = this.jwtService.sign({ uid: user._id });

    return { 
        user: { email: user.email, name: user.name }, 
        token 
    };
  }

  checkAuthStatus(user: User) {
    return {
      user: { email: user.email, name: user.name },
      token: this.jwtService.sign({ uid: user['_id'] })
    };
  }
}