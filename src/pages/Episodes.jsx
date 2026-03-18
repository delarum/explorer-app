import { useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";

function Episodes() {
  const { character } = useOutletContext();
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEpisodes = async () => {
      try {
        setLoading(true);
        
        // Extract episode IDs from URLs (e.g., "https://rickandmortyapi.com/api/episode/1" -> "1")
        const episodeIds = character.episode.map(url => url.split('/').pop());
        
        // Fetch all episodes in one request (API supports multiple IDs)
        const response = await fetch(
          `https://rickandmortyapi.com/api/episode/${episodeIds.join(',')}`
        );
        
        if (!response.ok) throw new Error('Failed to fetch episodes');
        
        const data = await response.json();
        // Handle both single episode (object) and multiple episodes (array) responses
        setEpisodes(Array.isArray(data) ? data : [data]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (character?.episode?.length > 0) {
      fetchEpisodes();
    } else {
      setLoading(false);
    }
  }, [character]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900/50 border border-red-500/50 text-red-200 p-4 rounded-lg">
        <p>Error loading episodes: {error}</p>
      </div>
    );
  }

  if (episodes.length === 0) {
    return (
      <div className="text-gray-400 text-center py-8">
        No episodes found for this character.
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
      <h3 className="text-lg font-semibold text-white mb-4">
        Appears in {episodes.length} episode{episodes.length !== 1 ? 's' : ''}
      </h3>
      
      <ul className="space-y-2">
        {episodes.map((episode) => (
          <li 
            key={episode.id}
            className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 flex justify-between items-center hover:border-green-500/30 transition-colors"
          >
            <div>
              <p className="font-bold text-white text-sm md:text-base">
                {episode.name}
              </p>
              <p className="text-xs text-gray-500 mt-1 font-mono">
                {episode.episode}
              </p>
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
              {episode.air_date}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Episodes;