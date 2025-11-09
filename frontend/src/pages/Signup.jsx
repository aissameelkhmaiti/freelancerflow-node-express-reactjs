import React, { useState } from 'react';
import image from '../assets/login.png';
import { useDispatch } from 'react-redux';
import { addUser } from '../redux/action/authAction';

const Signup = () => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'freelancer',
    location: '',
    bio: '',
    skills: '',
    portfolio: '',
    hourlyRate: '',
    companyName: '',
    image: null,
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData((prev) => ({ ...prev, image: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    const {
      fullName,
      email,
      password,
      confirmPassword,
      role,
      location,
      bio,
      skills,
      portfolio,
      hourlyRate,
      companyName,
      image,
    } = formData;

    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // Création de FormData pour multipart/form-data
    const user = new FormData();
    user.append('fullName', fullName);
    user.append('email', email);
    user.append('password', password);
    user.append('role', role);
    user.append('location', location);
    user.append('bio', bio);

    if (role === 'freelancer') {
      const skillsArray = skills ? skills.split(',').map((s) => s.trim()) : [];
      user.append('skills', JSON.stringify(skillsArray));
      user.append('portfolio', portfolio);
      user.append('hourlyRate', hourlyRate);
    }

    if (role === 'client') {
      user.append('companyName', companyName);
    }

    if (image) {
      user.append('image', image);
    }

    try {
      setLoading(true);
      const successResponse = await dispatch(addUser(user));

      if (successResponse) {
        setSuccess('Your account was created successfully');
        setFormData({
          fullName: '',
          email: '',
          password: '',
          confirmPassword: '',
          role: 'freelancer',
          location: '',
          bio: '',
          skills: '',
          portfolio: '',
          hourlyRate: '',
          companyName: '',
          image: null,
        });
        // Reset champ fichier
        document.getElementById('imageInput').value = null;
      } else {
        setError('Failed to create account. Please try again.');
      }
    } catch (err) {
      console.error('Error adding user:', err);
      setError('An error occurred while creating the account.');
    } finally {
      setLoading(false);
    }
  };

  const isFreelancer = formData.role === 'freelancer';
  const isClient = formData.role === 'client';

  return (
    <div className="min-h-screen flex items-center justify-center mt-35 bg-gray-100 text-gray-900">
      <div className="w-full max-w-5xl m-4 bg-white shadow-md rounded-lg flex overflow-hidden">
        <div className="w-full lg:w-1/2 p-8">
          <h2 className="text-3xl font-bold text-center mb-6">Create an Account</h2>

          {error && (
            <div className="mb-4 text-red-600 font-semibold text-center">{error}</div>
          )}
          {success && (
            <div className="mb-4 text-green-600 font-semibold text-center">{success}</div>
          )}

          <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-4">
            <input
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
            />
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
            />
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
            />
            <input
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              required
              className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
            />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
            >
              <option value="freelancer">Freelancer</option>
              <option value="client">Client</option>
            </select>
            <input
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="Location"
              className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
            />
            <input
              name="bio"
              type="text"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Short Bio"
              className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
            />

            {isFreelancer && (
              <>
                <input
                  name="skills"
                  type="text"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="Skills (comma separated)"
                  className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
                />
                <input
                  name="portfolio"
                  type="text"
                  value={formData.portfolio}
                  onChange={handleChange}
                  placeholder="Portfolio"
                  className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
                />
                <input
                  name="hourlyRate"
                  type="number"
                  value={formData.hourlyRate}
                  onChange={handleChange}
                  placeholder="Hourly Rate ($)"
                  className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
                />
              </>
            )}

            {isClient && (
              <input
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
              />
            )}

            <input
              id="imageInput"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="w-full py-2"
            />

            <button
              type="submit"
              disabled={loading}
              className={`mt-5 tracking-wide font-semibold text-white w-full py-4 rounded-lg flex items-center justify-center focus:shadow-outline focus:outline-none transition-all duration-300 ease-in-out ${
                loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-400 hover:bg-green-600'
              }`}
            >
              {loading ? 'Signing Up...' : 'Sign Up'}
            </button>
          </form>
        </div>

        <div className="flex-1 bg-green-100 text-center hidden lg:flex items-center justify-center">
          <img
            src={image}
             onChange={handleChange}
            alt="Login visual"
            className="m-12 w-90 h-90 rounded-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Signup;
