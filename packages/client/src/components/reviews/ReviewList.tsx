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

  const {
    mutate: handleSummarize,
    isPending: isSummaryLoading,
    isError: isSummaryError,
    error: summaryError,
    data: SummarizeResponse,
  } = useMutation<SummarizeResponse>({
    mutationFn: () => summarizeReviews(),
  });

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
            <ReviewSkeleton key={s} />
          </div>
        ))}
      </div>
    );
  }

  if (error) return <p className="text-red-500">{error.message}</p>;

  if (!ReviewData?.reviews.length) return null;

  const currentSummary = ReviewData.summary || SummarizeResponse?.summary;

  return (
    <div>
      <div className="mb-5">
        {currentSummary ? (
          <p>{currentSummary}</p>
        ) : (
          <div>
            <Button
              onClick={() => handleSummarize()}
              className="cursor-pointer"
              disabled={isSummaryLoading}
            >
              <HiSparkles />
              Summarize
            </Button>
            {isSummaryLoading && (
              <div className="py-3">
                <ReviewSkeleton />
              </div>
            )}
            {isSummaryError && (
              <p className="text-red-500">{summaryError.message}</p>
            )}
          </div>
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
