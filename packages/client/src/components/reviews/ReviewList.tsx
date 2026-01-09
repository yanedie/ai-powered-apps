import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Skeleton from 'react-loading-skeleton';
import StarRating from './StarRating';
import { Button } from '../ui/button';
import { HiSparkles } from 'react-icons/hi';

type Review = {
  id: string;
  author: string;
  content: string;
  rating: number;
  createdAt: string;
};

type ReviewResponse = {
  reviews: Review[];
  summary: string;
};

export type Props = {
  productId: number;
};

const ReviewList = ({ productId }: Props) => {
  const fetchReviews = async () => {
    const { data } = await axios.get<ReviewResponse>(
      `/api/product/${productId}/reviews`
    );
    return data;
  };

  const {
    data: ReviewData,
    isLoading,
    error,
  } = useQuery<ReviewResponse>({
    queryKey: ['reviews', productId],
    queryFn: fetchReviews,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5">
        {[1, 2, 3].map((s) => (
          <div key={s}>
            <Skeleton width={150} />
            <Skeleton width={100} />
            <Skeleton count={2} />
          </div>
        ))}
      </div>
    );
  }

  if (error) return <p className="text-red-500">{error.message}</p>;

  if (!ReviewData?.reviews.length) return null;

  return (
    <div>
      <div className="mb-5">
        {ReviewData?.summary ? (
          <p>{ReviewData?.summary}</p>
        ) : (
          <Button>
            <HiSparkles />
            Summarize
          </Button>
        )}
      </div>
      {ReviewData?.reviews.map((r) => (
        <div key={r.id} className="flex flex-col gap-5">
          <div className="font-semibold">{r.author}</div>
          <div>
            <StarRating value={r.rating} />
          </div>
          <p className="py-2">{r.content}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
