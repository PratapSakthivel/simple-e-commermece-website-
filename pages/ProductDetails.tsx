
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants.ts';
import { useApp } from '../context/AppContext.tsx';
import { generateProductReview } from '../services/geminiService.ts';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useApp();
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiReview, setAiReview] = useState<any>(null);

  const product = PRODUCTS.find(p => p.id === id);

  useEffect(() => {
    setAiReview(null);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <Link to="/" className="text-indigo-600 hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const handleGenerateAIReview = async () => {
    setLoadingAI(true);
    const review = await generateProductReview(product.name, product.category);
    setAiReview(review);
    setLoadingAI(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors font-medium">
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Back to listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm aspect-square">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col">
          <div className="mb-6">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{product.category}</span>
            <h1 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4 tracking-tight">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i} 
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-2 text-sm text-gray-500 font-medium">{product.rating} / 5.0</span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-green-600 font-semibold">In Stock ({product.stock})</span>
            </div>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">{product.description}</p>

          <div className="mb-10">
            <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            <p className="text-sm text-gray-500 mt-1 font-medium">Free shipping on all orders</p>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-auto">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* AI Review Section */}
      <div className="bg-white rounded-3xl p-8 lg:p-12 border border-gray-200 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">AI Product Insights</h2>
            <p className="text-gray-600 mt-2 font-medium">Experience real-time AI summary analysis.</p>
          </div>
          <button 
            onClick={handleGenerateAIReview}
            disabled={loadingAI}
            className={`flex items-center space-x-2 px-6 py-3 bg-gray-50 border border-gray-200 text-indigo-600 rounded-full hover:bg-indigo-50 transition-all font-bold disabled:opacity-50`}
          >
            {loadingAI ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <span>Generate AI Insights</span>
              </>
            )}
          </button>
        </div>

        {aiReview ? (
          <div className="bg-indigo-50/50 rounded-2xl p-6 lg:p-8 border border-indigo-100 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                  {aiReview.reviewerName[0]}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{aiReview.reviewerName}</h4>
                  <p className="text-xs text-indigo-600 font-bold">AI Synthesis Agent</p>
                </div>
              </div>
            </div>
            
            <p className="text-gray-800 text-lg leading-relaxed mb-8 italic">"{aiReview.comment}"</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-bold text-green-700 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Strengths
                </h5>
                <ul className="space-y-2">
                  {aiReview.pros.map((pro: string, idx: number) => (
                    <li key={idx} className="text-sm text-gray-700 font-medium flex items-start">
                      <span className="mr-2 text-green-500">•</span> {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-red-700 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  Weaknesses
                </h5>
                <ul className="space-y-2">
                  {aiReview.cons.map((con: string, idx: number) => (
                    <li key={idx} className="text-sm text-gray-700 font-medium flex items-start">
                      <span className="mr-2 text-red-500">•</span> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-10 text-center border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
            <p className="text-gray-500 font-semibold">Click to generate intelligent insights for this product.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
