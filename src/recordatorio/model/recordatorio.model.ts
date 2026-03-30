import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Note } from "../../note/model/note.model";

@Entity()
export class Recordatorio {
  @PrimaryGeneratedColumn({ name: 'recordatorio_id' })
  id: number;

  @Column()
  title: string;

  @Column()
  descripcion: string;

  @Column({ type: 'timestamp' })
  fecha: Date;

  @Column({ default: true })
  activo: boolean;

  @ManyToOne(() => Note, { nullable: false, eager: true })
  @JoinColumn({ name: 'note_id' })
  note: Note;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}