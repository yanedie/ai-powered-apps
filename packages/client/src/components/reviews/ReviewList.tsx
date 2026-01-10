import { useMutation, useQuery } from '@tanstack/react-query';
import { HiSparkles } from 'react-icons/hi';
import { Button } from '../ui/button';
import ReviewSkeleton from './ReviewSkeleton';
import StarRating from './StarRating';
import type { ReviewResponse, SummarizeResponse } from './reviewApi';
import reviewApi from './reviewApi';

type Props = {
  productId: number;
};

const ReviewList = ({ productId }: Props) => {
  const summaryMutation = useMutation<SummarizeResponse>({
    mutationFn: () => reviewApi.summarizeReviews(productId),
  });

  const reviewsQuery = useQuery<ReviewResponse>({
    queryKey: ['reviews', productId],
    queryFn: () => reviewApi.fetchReviews(productId),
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
