import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  Req,
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { RestaurantsService } from '../restaurants/restaurants.service';
import type { CreateReviewDto } from './dto/create-review.dto';
import type { UpdateReviewDto } from './dto/update-review.dto';
import { User } from '../users/entities/user.entity';
import { Request } from 'express';

interface UserRequest extends Request {
  user: User;
}

@Controller('reviews')
export class ReviewsController {
  constructor(
    private readonly reviewsService: ReviewsService,
    private readonly restaurantsService: RestaurantsService,
  ) {}

  @Post(':restaurantId')
  async create(
    @Param('restaurantId') restaurantId: string,
    @Body() createReviewDto: CreateReviewDto,
    @Req() req: UserRequest,
  ) {
    const usuario = req.user;
    const restaurant = await this.restaurantsService.findOne(+restaurantId);
    return this.reviewsService.create(
      restaurant,
      usuario,
      createReviewDto.calificacion,
      createReviewDto.comentario,
    );
  }

  @Get(':restaurantId')
  async getByRestaurant(@Param('restaurantId') restaurantId: string) {
    const restaurant = await this.restaurantsService.findOne(+restaurantId);
    return this.reviewsService.getByRestaurant(restaurant);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateReviewDto: UpdateReviewDto,
    @Req() req: UserRequest,
  ) {
    const usuario = req.user;
    return this.reviewsService.update(+id, usuario, updateReviewDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: UserRequest) {
    const usuario = req.user;
    return this.reviewsService.remove(+id, usuario);
  }
}
