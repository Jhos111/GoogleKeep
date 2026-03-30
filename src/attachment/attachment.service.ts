import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Attachment } from "./model/attachment.model";

@Injectable()
export class AttachmentService {
  constructor(
    @InjectRepository(Attachment)
    private readonly repository: Repository<Attachment>
  ) {}

  getAll() {
    return this.repository.find({
      select: ['id', 'filename', 'mimetype', 'created_at', 'updated_at', 'note'],
    });
  }

  getById(id: number) {
    return this.repository.findOne({ where: { id } });
  }

  async save(file: Express.Multer.File, note_id: number) {
    const entity = this.repository.create({
      filename: file.originalname,
      mimetype: file.mimetype,
      data: file.buffer,
      note: { id: note_id } as any,
    });
    await this.repository.save(entity);
    return 'Archivo guardado correctamente!!!';
  }

  async delete(id: number) {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new Error(`Attachment con id ${id} no encontrado`);
    await this.repository.delete({ id });
    return 'Se eliminó correctamente!!!';
  }
}