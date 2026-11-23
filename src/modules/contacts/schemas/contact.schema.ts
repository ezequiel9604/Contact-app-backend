import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import type { Coordinates } from '../interfaces/contact';

export type ContactDocument = Document & Contacts;

@Schema({ timestamps: true })
export class Contacts {
  @Prop({ type: String, required: true, unique: true })
  _id!: string;

  @Prop({ required: true, trim: true })
  initials!: string;

  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, trim: true })
  phoneNumber!: string;

  @Prop({ required: false, trim: true, lowercase: true })
  email!: string;

  @Prop({ required: false, trim: true })
  address!: string;

  @Prop({
    type: Object,
    required: false,
    default: { latitude: 0, longitude: 0 },
  })
  coordinates!: Coordinates;

  @Prop({ default: false })
  isDeleted!: boolean;

  @Prop({ default: new Date() })
  createdAt!: Date;
}

export const ContactSchema = SchemaFactory.createForClass(Contacts);
