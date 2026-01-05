import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import {
  PrismaClient,
  type Review,
  type Summary,
} from '../generated/prisma/client';
import dayjs from 'dayjs';

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });

export const reviewRepository = {
  getReviews: (productId: number, limit?: number): Promise<Review[]> => {
    return prisma.review.findMany({
      where: { productId },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  },

  storeReviewsSummary: (productId: number, summary: string): Promise<any> => {
    const now = new Date();
    const expiresAt = dayjs().add(7, 'days').toDate();
    const data = {
      content: summary,
      expiresAt,
      generatedAt: now,
      productId,
    };

    return prisma.summary.upsert({
      where: { productId },
      create: data,
      update: data,
    });
  },

  getReviewsSummary: (productId: number): Promise<Summary | null> => {
    return prisma.summary.findUnique({
      where: { productId },
    });
  },
};
