import React from 'react'
import { useQuery } from 'react-query';
import LoadingSpinner from '../../../Shared/LoadingSpinner/LoadingSpinner';
import Swal from 'sweetalert2';
import ReactStars from "react-rating-stars-component";
import { useAuthState } from 'react-firebase-hooks/auth';
import auth from '../../../Firebase/Firebase.init';

const ReviewSection = () => {
  const [user, loading] = useAuthState(auth);

  const fetchPosts = async () => {
    const response = await fetch('https://bd-mart-manufacture-server-zeta.vercel.app/api/review');
    const data = await response.json();
    return data;
  };

  const { data: reviews = [], isLoading, isError, error } = useQuery(['reviews'], fetchPosts);

  if (isLoading || loading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: `${error.message}`,
      footer: '<a href="">Why do I have this issue?</a>'
    });
    return null;
  }

  function formatDate(originalDateString) {
    const date = new Date(originalDateString);
    const options = { year: 'numeric', month: 'long', day: '2-digit' };
    return new Intl.DateTimeFormat('en-US', options).format(date);
  }

  const profileImageUrl = user?.photoURL;

  return (
    <div className="lg:px-32 px-8 text-center py-16">
      <h3 className="text-3xl font-bold mb-10">User Reviews</h3>

      {/* Grid Layout for Reviews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((items, idx) => (
          <div key={idx} className="border rounded-lg shadow-md p-6 text-left hover:shadow-lg transition">
            <div className="flex items-center mb-4">
              <img
                className="h-12 w-12 rounded-full object-cover border"
                src={
                  profileImageUrl
                    ? profileImageUrl
                    : "https://media.istockphoto.com/id/587805156/vector/profile-picture-vector-illustration.jpg?s=1024x1024"
                }
                alt="user profile"
              />
              <div className="ml-4">
                <p className="font-bold text-gray-900">{items.name}</p>
                <p className="text-sm text-gray-500">{formatDate(items.createdAt)}</p>
              </div>
            </div>

            <ReactStars
              count={5}
              value={items.rating}
              size={22}
              activeColor="#fbbf24"
            />

            <p className="mt-4 text-gray-700">{items.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReviewSection;
