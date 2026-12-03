import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ collection: 'revoked_tokens' })
export class RevokedToken {
  @Prop({ type: String, required: true })
  _id!: string;

  @Prop({ type: Date, required: true })
  expiresAt!: Date;
}

export const RevokedTokenSchema = SchemaFactory.createForClass(RevokedToken);

RevokedTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
