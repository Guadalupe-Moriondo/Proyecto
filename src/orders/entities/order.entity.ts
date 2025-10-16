import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

// Enum con los posibles estados de una orden
export enum EstadoOrden {
  PENDIENTE = 'pendiente',
  EN_PREPARACION = 'en_preparacion',
  EN_CAMINO = 'en_camino',
  ENTREGADA = 'entregada',
  CANCELADA = 'cancelada',
}

@Entity('ordenes')
export class Order {
  @PrimaryGeneratedColumn({ name: 'idOrden' })
  id: number;

  @Column('decimal', { precision: 10, scale: 2 })
  total: number;

  @Column({
    type: 'enum',
    enum: EstadoOrden,
    default: EstadoOrden.PENDIENTE,
  })
  estado: EstadoOrden;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @Column({ name: 'idUsuario' })
  idUsuario: number;

  @ManyToOne(() => User, (user) => user.ordenes)
  @JoinColumn({ name: 'idUsuario' })
  usuario: User;
}
