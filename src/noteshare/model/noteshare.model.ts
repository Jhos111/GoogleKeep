import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Note } from "../../note/model/note.model";
import { Usuario } from "../../usuario/model/usuario.model";

@Entity()
export class Noteshare {
  @PrimaryGeneratedColumn({ name: 'noteshare_id' })
  id: number;

  @Column()
  role: number;

  @ManyToOne(() => Usuario, { nullable: false, eager: true })
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @ManyToOne(() => Note, { nullable: false, eager: true })
  @JoinColumn({ name: 'note_id' })
  note: Note;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}