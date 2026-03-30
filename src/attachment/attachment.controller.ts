import {
  Controller, Param, ParseIntPipe, Post,
  UploadedFile, UseInterceptors, Body
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { AttachmentService } from "./attachment.service";

@Controller('attachment')
export class AttachmentController {
  constructor(private readonly service: AttachmentService) {}

  @Post('getall')
  getAll() {
    return this.service.getAll();
  }

  @Post('getbyid/:id')
  getById(@Param('id', ParseIntPipe) id: number) {
    return this.service.getById(id);
  }

  // En Postman: form-data con campo "file" (archivo) y "note_id" (número)
  @Post('save')
  @UseInterceptors(FileInterceptor('file'))
  async save(
    @UploadedFile() file: Express.Multer.File,
    @Body('note_id', ParseIntPipe) note_id: number,
  ) {
    return await this.service.save(file, note_id);
  }

  @Post('delete/:id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.service.delete(id);
  }
}