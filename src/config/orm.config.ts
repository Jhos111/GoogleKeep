import { registerAs } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { Usuario } from "../usuario/model/usuario.model";
import { Note } from "../note/model/note.model";
import { Noteshare } from "../noteshare/model/noteshare.model";
import { Recordatorio } from "../recordatorio/model/recordatorio.model";
import { Attachment } from "../attachment/model/attachment.model";

export default registerAs(
  'orm.config',
  (): TypeOrmModuleOptions => ({
    type: 'postgres',
    host: '127.0.0.1',
    port: 5432,
    username: 'sa',
    password: '1844',
    database: 'googlekeep-db',
    entities: [Usuario, Note, Noteshare, Recordatorio, Attachment], // ✅ todas las entidades
    synchronize: true,
  }),
);