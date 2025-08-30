import React, { useEffect } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { useNavigate } from 'react-router-dom';
import Footer from './student/Footer';

const ContactForm = () => {
  const [state, handleSubmit] = useForm("xyzkbwqk");
  const navigate = useNavigate();

  useEffect(() => {
    if (state.succeeded) {
      const timer = setTimeout(() => {
        navigate('/');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [state.succeeded, navigate]);

  return (
    <>
      <div className="mt-20 h-full">
        {state.succeeded ? (
          <p className="text-center text-green-500 dark:text-green-400">
            You will receive a response from the team soon!
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            method="POST"
            action="https://formspree.io/f/xyzkbwqk"
            className="max-w-lg mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg space-y-6"
          >
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                required
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
                className="text-red-500 text-sm"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="message" className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                required
              />
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
                className="text-red-500 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={state.submitting}
              className="w-full p-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition duration-300 disabled:opacity-50"
            >
              Submit
            </button>
          </form>
        )}
      </div>
      <Footer />
    </>
  );
};

export default ContactForm;
