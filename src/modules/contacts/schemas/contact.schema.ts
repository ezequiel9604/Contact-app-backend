import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import type { Coordinates } from '../interfaces/contact';

export type ContactDocument = HydratedDocument<Contacts>;

@Schema({ timestamps: true })
export class Contacts {
  @Prop({ required: true, unique: true })
  id!: number;

  @Prop({ required: true, trim: true })
  initials!: string;

  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, trim: true })
  phoneNumber!: string;

  @Prop({ required: true, trim: true, lowercase: true })
  email!: string;

  @Prop({ required: true, trim: true })
  address!: string;

  @Prop({
    type: Object,
    required: false,
    default: { latitude: 0, longitude: 0 },
  })
  coordinates!: Coordinates;

  @Prop({ default: false })
  isDeleted!: boolean;
}

export const ContactSchema = SchemaFactory.createForClass(Contacts);
