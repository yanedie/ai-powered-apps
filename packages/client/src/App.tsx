import ReviewList from './components/reviews/ReviewList';

function App() {
  return (
    <div className="p-4 h-screen w-full flex items-center justify-center">
      <div className="w-full max-w-4xl h-full">
        <ReviewList productId={3} />
      </div>
    </div>
  );
}
export default App;
