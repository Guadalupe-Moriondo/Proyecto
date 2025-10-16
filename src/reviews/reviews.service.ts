import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { Restaurant } from '../restaurants/entities/restaurant.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
  ) {}

  async create(
    restaurant: Restaurant,
    usuario: User,
    calificacion: number,
    comentario: string,
  ): Promise<Review> {
    const review = this.reviewRepository.create({
      restaurant,
      usuario,
      calificacion,
      comentario,
    });
    return this.reviewRepository.save(review);
  }

  async getByRestaurant(restaurant: Restaurant): Promise<Review[]> {
    return this.reviewRepository.find({
      where: { restaurant },
      relations: ['usuario'],
    });
  }

  async update(
    id: number,
    usuario: User,
    updateData: { calificacion?: number; comentario?: string },
  ): Promise<Review> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ['usuario'],
    });
    if (!review)
      throw new NotFoundException(`Reseña con id ${id} no encontrada`);

    if (review.usuario.id !== usuario.id)
      throw new ForbiddenException('No podes editar esta reseña');

    Object.assign(review, updateData);
    return this.reviewRepository.save(review);
  }

  async remove(id: number, usuario: User): Promise<void> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: ['usuario'],
    });
    if (!review)
      throw new NotFoundException(`Reseña con id ${id} no encontrada`);

    if (review.usuario.id !== usuario.id)
      throw new ForbiddenException('No podes eliminar esta reseña');

    await this.reviewRepository.remove(review);
  }
}
