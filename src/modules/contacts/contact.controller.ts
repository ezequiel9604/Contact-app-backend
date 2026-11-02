import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ContactService } from './contact.service';
import type { Contact } from './interfaces/contact';

@Controller('contacts')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get()
  @HttpCode(200)
  async findAll(): Promise<Contact[]> {
    return await this.contactService.findAll();
  }

  @Get('search')
  @HttpCode(200)
  async searchBy(
    @Query() search: Partial<Omit<Contact, 'id'>>,
  ): Promise<Contact[]> {
    return await this.contactService.searchBy(search);
  }

  @Get(':id')
  @HttpCode(200)
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Contact> {
    return await this.contactService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  async create(@Body() body: Omit<Contact, 'id'>): Promise<Contact> {
    return await this.contactService.create(body);
  }

  @Patch(':id')
  @HttpCode(200)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<Omit<Contact, 'id'>>,
  ): Promise<Contact> {
    return await this.contactService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.contactService.remove(id);
  }
}
