// src/components/Hero.jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../redux/action/projetAction';

const Hero = () => {
  const dispatch = useDispatch();
  const { projects, loading, error } = useSelector((state) => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject);

  const totalPages = Math.ceil(projects.length / projectsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="p-8 mt-25">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#00df9a]">Bienvenue sur FreelanceFlow</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Trouvez ou postez des projets freelance facilement.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mb-6">📂 Projets disponibles</h2>

      {loading ? (
        <p>Chargement...</p>
      ) : error ? (
        <p className="text-red-500">Erreur : {error}</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentProjects.map((project) => (
            <div
              key={project._id}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-[#00df9a] mb-2">{project.title}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">{project.description}</p>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-3">
                Budget : {project.budget}
              </p>
              <button className="mt-4 bg-[#00df9a] px-4 py-2 rounded text-black hover:bg-black hover:text-white duration-300">
                Postuler
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center mt-8 space-x-2">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => handlePageChange(pageNum)}
            className={`px-4 py-2 rounded ${
              currentPage === pageNum
                ? 'bg-[#00df9a] text-black'
                : 'bg-gray-200 dark:bg-gray-700 dark:text-white hover:bg-[#00df9a] hover:text-black transition'
            }`}
          >
            {pageNum}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Hero;
