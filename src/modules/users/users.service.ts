import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { randomBytes, scryptSync } from 'crypto';
import { generateId } from '../../common/utils';
import { Users } from './schemas/users.schema';

type CreateUserData = Omit<Users, '_id' | 'createdAt'>;
type UpdateUserData = Partial<CreateUserData>;

@Injectable()
export class UsersService {
  constructor(@InjectModel(Users.name) private userModel: Model<Users>) {}

  async findAll(): Promise<Users[]> {
    return this.userModel.find().select('-password').sort({ name: 1 }).exec();
  }

  async findOne(id: string): Promise<Users> {
    const user = await this.userModel
      .findOne({ _id: id })
      .select('-password')
      .select('-__v')
      .select('-createdAt')
      .select('-updatedAt')
      .exec();
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<Users | null> {
    return this.userModel.findOne({ email: email.trim().toLowerCase() }).exec();
  }

  async create(data: CreateUserData): Promise<Users> {
    const email = data.email.trim().toLowerCase();
    if (await this.userModel.exists({ email })) {
      throw new ConflictException(`User with email ${email} already exists`);
    }

    const createdUser = new this.userModel({
      ...data,
      _id: generateId(),
      email,
      password: this.hashPassword(data.password),
    });
    await createdUser.save();
    return this.findOne(createdUser._id);
  }

  async update(id: string, data: UpdateUserData): Promise<Users> {
    const changes: UpdateUserData = { ...data };

    if (changes.email) {
      changes.email = changes.email.trim().toLowerCase();
      const existing = await this.userModel.exists({
        email: changes.email,
        _id: { $ne: id },
      });
      if (existing) {
        throw new ConflictException(
          `User with email ${changes.email} already exists`,
        );
      }
    }

    if (changes.password) {
      changes.password = this.hashPassword(changes.password);
    }

    const user = await this.userModel
      .findOneAndUpdate({ _id: id }, changes, { new: true })
      .select('-password')
      .exec();
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  async remove(id: string): Promise<void> {
    const result = await this.userModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
  }

  private hashPassword(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
  }
}
