import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ContactService } from './contact.service';
import type { Contact } from './interfaces/contact';
import { QueryContactDto } from './dto/contact.dto';

@Controller('contacts')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get()
  @HttpCode(200)
  async findAll(@Query() query: QueryContactDto): Promise<Contact[]> {
    return await this.contactService.findAll(query);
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
  async findOne(@Param('id') id: string): Promise<Contact> {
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
    @Param('id') id: string,
    @Body() body: Partial<Omit<Contact, 'id'>>,
  ): Promise<Contact> {
    return await this.contactService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id') id: string): Promise<void> {
    await this.contactService.remove(id);
  }
}
