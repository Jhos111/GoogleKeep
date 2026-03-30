import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Recordatorio } from "./model/recordatorio.model";
import { RecordatorioDto } from "./dto/recordatorio.dto";

@Injectable()
export class RecordatorioService {
  constructor(
    @InjectRepository(Recordatorio)
    private readonly repository: Repository<Recordatorio>
  ) {}

  getAll() {
    return this.repository.find();
  }

  getById(id: number) {
    return this.repository.findOne({ where: { id } });
  }

  async save(data: RecordatorioDto) {
    if (data.id != undefined && data.id != null && data.id != 0) {
      const entity = await this.repository.findOneBy({ id: data.id });
      if (!entity) throw new Error(`Recordatorio con id ${data.id} no encontrado`);
      await this.repository.update({ id: data.id }, {
        title: data.title,
        descripcion: data.descripcion,
        fecha: data.fecha,
        activo: data.activo,
        note: { id: data.note } as any,
      });
      return 'Se actualizó correctamente!!!';
    } else {
      const entity = this.repository.create({
        title: data.title,
        descripcion: data.descripcion,
        fecha: data.fecha,
        activo: data.activo,
        note: { id: data.note } as any,
      });
      await this.repository.save(entity);
      return 'Se guardó correctamente!!!';
    }
  }

  async delete(id: number) {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new Error(`Recordatorio con id ${id} no encontrado`);
    await this.repository.delete({ id });
    return 'Se eliminó correctamente!!!';
  }
}