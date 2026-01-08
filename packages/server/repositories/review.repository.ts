import prisma from '../db/prisma';
import { type Review, type Summary } from '../generated/prisma/client';
import dayjs from 'dayjs';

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

  getReviewsSummary: async (productId: number): Promise<string | null> => {
    const summary = await prisma.summary.findFirst({
      where: {
        AND: {
          productId,
          expiresAt: { gt: new Date() },
        },
      },
    });
    return summary ? summary.content : null;
  },
};
