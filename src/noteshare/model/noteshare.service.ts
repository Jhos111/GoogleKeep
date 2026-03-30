import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Noteshare } from "../model/noteshare.model";
import { NoteshareDto } from "../dto/noteshare.dto";

@Injectable()
export class NoteShareService {
  constructor(
    @InjectRepository(Noteshare)
    private readonly repository: Repository<Noteshare>
  ) {}

  getAll() {
    return this.repository.find();
  }

  getById(id: number) {
    return this.repository.findOne({ where: { id } });
  }

  async save(data: NoteshareDto) {
    if (data.id != undefined && data.id != null && data.id != 0) {
      const entity = await this.repository.findOneBy({ id: data.id });
      if (!entity) throw new Error(`Entidad con id ${data.id} no encontrado`);

      await this.repository.update({ id: data.id }, {
        role: data.role,
        usuario: { id: data.usuario } as any,
        note: { id: data.note } as any,
      });
      return 'Se actualizó correctamente!!!';
    } else {
      const entity = this.repository.create({
        role: data.role,
        usuario: { id: data.usuario } as any,
        note: { id: data.note } as any,
      });
      await this.repository.save(entity);
      return 'Se guardó correctamente!!!';
    }
  }

  async delete(id: number) {
    const entity = await this.findById(id);
    if (!entity) throw new Error(`Entidad con id ${id} no encontrado`);
    await this.repository.delete({ id });
    return 'Se eliminó correctamente!!!';
  }

  async findById(id: number) {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new Error(`Entidad con id ${id} no encontrado`);
    return entity;
  }
}