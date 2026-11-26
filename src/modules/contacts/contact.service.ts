import { Injectable, NotFoundException } from '@nestjs/common';
import {
  normalizeString as nomarmalizeString,
  generateId,
} from '../../common/utils';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Contacts } from './schemas/contact.schema';
import { QueryContactDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectModel(Contacts.name) private contactModel: Model<Contacts>,
  ) {}

  async findAll(query: QueryContactDto = {}): Promise<Contacts[]> {
    const sortOrder = query.sort === 'desc' ? -1 : 1;
    const limit = query.limit ?? 0;

    return this.contactModel
      .find()
      .sort({ name: sortOrder })
      .limit(limit)
      .exec();
  }

  async searchBy(filters: Partial<Omit<Contacts, 'id'>>): Promise<Contacts[]> {
    if (Object.keys(filters).length === 0) {
      return await this.findAll();
    }

    const name = nomarmalizeString(filters.name || '');

    return await this.contactModel
      .find({ name: { $regex: name, $options: 'i' } })
      .exec();
  }

  async findOne(id: string): Promise<Contacts> {
    const contact = await this.contactModel.findOne({ _id: id }).exec();
    if (!contact) {
      throw new NotFoundException(`Contact with id ${id} not found`);
    }
    return contact;
  }

  async create(
    data: Omit<Contacts, 'isDeleted' | 'createdAt' | '_id'>,
  ): Promise<Contacts> {
    const id = generateId();
    const contact = { ...data, _id: id };
    const createdContact = new this.contactModel(contact);
    return await createdContact.save();
  }

  async update(
    id: string,
    data: Partial<Omit<Contacts, 'id'>>,
  ): Promise<Contacts> {
    const contact = await this.findOne(id);
    if (!contact) {
      throw new NotFoundException(`Contact with id ${id} not found`);
    }
    Object.assign(contact, data);
    await this.contactModel.updateOne({ _id: id }, contact).exec();
    return contact;
  }

  async remove(id: string): Promise<void> {
    const contact = await this.contactModel.deleteOne({ _id: id }).exec();
    if (!contact) {
      throw new NotFoundException(`Contact with id ${id} not found`);
    }
  }
}
