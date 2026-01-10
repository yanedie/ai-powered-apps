import { useMutation, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { HiSparkles } from 'react-icons/hi';
import { Button } from '../ui/button';
import ReviewSkeleton from './ReviewSkeleton';
import StarRating from './StarRating';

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

type SummarizeResponse = {
  summary: string;
};

type Props = {
  productId: number;
};

const ReviewList = ({ productId }: Props) => {
  const summarizeReviews = async () => {
    const { data } = await axios.post<SummarizeResponse>(
      `/api/product/${productId}/reviews/summarize`
    );
    return data;
  };

  const summaryMutation = useMutation<SummarizeResponse>({
    mutationFn: () => summarizeReviews(),
  });

  const fetchReviews = async () => {
    const { data } = await axios.get<ReviewResponse>(
      `/api/product/${productId}/reviews`
    );
    return data;
  };

  const reviewsQuery = useQuery<ReviewResponse>({
    queryKey: ['reviews', productId],
    queryFn: fetchReviews,
  });

  if (reviewsQuery.isLoading) {
    return (
      <div className="flex flex-col gap-5">
        {[1, 2, 3].map((s) => (
          <div key={s}>
            <ReviewSkeleton key={s} />
          </div>
        ))}
      </div>
    );
  }

  if (reviewsQuery.error)
    return <p className="text-red-500">{reviewsQuery.error.message}</p>;

  if (!reviewsQuery.data?.reviews.length) return null;

  const currentSummary =
    reviewsQuery.data.summary || summaryMutation.data?.summary;

  return (
    <div>
      <div className="mb-5">
        {currentSummary ? (
          <p>{currentSummary}</p>
        ) : (
          <div>
            <Button
              onClick={() => summaryMutation.mutate()}
              className="cursor-pointer"
              disabled={summaryMutation.isPending}
            >
              <HiSparkles />
              Summarize
            </Button>
            {summaryMutation.isPending && (
              <div className="py-3">
                <ReviewSkeleton />
              </div>
            )}
            {summaryMutation.isError && (
              <p className="text-red-500">{summaryMutation.error.message}</p>
            )}
          </div>
        )}
      </div>
      {reviewsQuery.data.reviews.map((r) => (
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
