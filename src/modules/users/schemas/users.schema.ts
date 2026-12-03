import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = Document & Users;

@Schema({ timestamps: true })
export class Users {
  @Prop({ type: String, required: true, unique: true })
  _id!: string;

  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, trim: true, unique: true })
  email!: string;

  @Prop({ required: true, trim: true })
  password!: string;

  @Prop({ default: new Date() })
  createdAt!: Date;
}

export const UserSchema = SchemaFactory.createForClass(Users);
