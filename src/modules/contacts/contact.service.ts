import { Injectable, NotFoundException } from '@nestjs/common';
import { normalizeString as nomarmalizeString } from '../../common/utils';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Contacts } from './schemas/contact.schema';

@Injectable()
export class ContactService {
  private static nextId = 1;

  constructor(
    @InjectModel(Contacts.name) private contactModel: Model<Contacts>,
  ) {}

  async findAll(): Promise<Contacts[]> {
    return (await this.contactModel.find().exec()) as Contacts[];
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

  async findOne(id: number): Promise<Contacts> {
    const contact = await this.contactModel.findOne({ id }).exec();
    if (!contact) {
      throw new NotFoundException(`Contact with id ${id} not found`);
    }
    return contact;
  }

  async create(data: Omit<Contacts, 'id'>): Promise<Contacts> {
    const contact: Contacts = { id: ContactService.nextId++, ...data };
    const createdContact = new this.contactModel(contact);
    return await createdContact.save();
  }

  async update(
    id: number,
    data: Partial<Omit<Contacts, 'id'>>,
  ): Promise<Contacts> {
    const contact = await this.findOne(id);
    if (!contact) {
      throw new NotFoundException(`Contact with id ${id} not found`);
    }
    Object.assign(contact, data);
    await this.contactModel.updateOne({ id }, contact).exec();
    return contact;
  }

  async remove(id: number): Promise<void> {
    const contact = await this.findOne(id);
    if (!contact) {
      throw new NotFoundException(`Contact with id ${id} not found`);
    }
    await this.contactModel.deleteOne({ id: contact.id }).exec();
  }
}
