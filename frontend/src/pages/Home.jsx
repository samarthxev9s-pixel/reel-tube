import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlay, FiRefreshCw, FiTrendingUp } from 'react-icons/fi';
import API from '../api/axios';
import VideoCard from '../components/VideoCard';

const categories = ['All', 'Music', 'Gaming', 'Education', 'Entertainment', 'Sports', 'Tech', 'Comedy'];

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');
  const [feed, setFeed] = useState('latest');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const params = { type: 'long', limit: 36 };
      if (category !== 'All') params.category = category;
      const [longRes, shortRes] = await Promise.all([
        API.get('/videos', { params }),
        API.get('/videos', { params: { type: 'short', limit: 10 } })
      ]);
      let items = longRes.data.videos || [];
      if (feed === 'popular') items = [...items].sort((a, b) => (b.views || 0) - (a.views || 0));
      setVideos(items);
      setShorts(shortRes.data.videos || []);
    } catch (err) {
      console.error('Home feed error:', err);
      setError(err.response?.data?.message || 'Could not load videos. Please try again.');
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, [category, feed]);

  return (
    <div className="space-y-7">
      <section className="rounded-2xl border p-5 sm:p-7 overflow-hidden relative"
        style={{ background: 'linear-gradient(115deg, rgba(255,0,0,.16), rgba(255,255,255,.025) 58%)', borderColor: 'var(--border)' }}>
        <div className="relative z-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[.24em] font-semibold mb-2" style={{ color: 'var(--accent)' }}>Your video universe</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Discover something <span style={{ color: 'var(--accent)' }}>awesome.</span></h1>
          <p className="text-sm sm:text-base mt-2 max-w-xl" style={{ color: 'var(--muted)' }}>Fresh videos, creators you love, and quick Shorts — all in one place.</p>
          <div className="flex flex-wrap gap-2 mt-5">
            <Link to="/trending" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: 'var(--accent)' }}><FiTrendingUp /> Explore trending</Link>
            <Link to="/shorts" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border" style={{ borderColor: 'var(--border)' }}><FiPlay /> Watch Shorts</Link>
          </div>
        </div>
        <div className="absolute -right-12 -bottom-24 w-64 h-64 rounded-full blur-3xl opacity-20" style={{ background: 'var(--accent)' }} />
      </section>

      {shorts.length > 0 && <section>
        <div className="flex items-center justify-between mb-3">
          <div><h2 className="text-lg font-bold">Shorts</h2><p className="text-xs" style={{ color: 'var(--muted)' }}>Quick videos worth your time</p></div>
          <Link to="/shorts" className="text-sm font-medium hover:underline" style={{ color: 'var(--accent)' }}>View all →</Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {shorts.map(short => <Link key={short._id} to="/shorts" className="group flex-shrink-0 w-32 sm:w-40">
            <div className="aspect-[9/14] rounded-xl overflow-hidden relative" style={{ background: 'var(--card)' }}>
              <img src={short.thumbnail} alt={short.title} loading="lazy" className="w-full h-full object-cover transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-3 text-white"><p className="text-xs font-semibold line-clamp-2">{short.title}</p><p className="text-[10px] text-white/70 mt-1">{short.user?.channelName || short.user?.username || 'Creator'}</p></div>
            </div>
          </Link>)}
        </div>
      </section>}

      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div><h2 className="text-xl font-bold">Recommended videos</h2><p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>A fresh mix selected for you</p></div>
          <div className="flex items-center gap-2">
            <button onClick={() => setFeed('latest')} className={`feed-toggle ${feed === 'latest' ? 'feed-toggle-active' : ''}`}>Latest</button>
            <button onClick={() => setFeed('popular')} className={`feed-toggle ${feed === 'popular' ? 'feed-toggle-active' : ''}`}>Popular</button>
            <button onClick={fetchData} title="Refresh feed" className="p-2 rounded-full border" style={{ borderColor: 'var(--border)' }}><FiRefreshCw size={15} /></button>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map(cat => <button key={cat} onClick={() => setCategory(cat)} className={`category-chip ${category === cat ? 'category-chip-active' : ''}`}>{cat}</button>)}
        </div>
        {loading ? <div className="video-grid">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="animate-pulse"><div className="aspect-video rounded-xl mb-3" style={{ background: 'var(--card)' }} /><div className="h-4 rounded w-3/4 mb-2" style={{ background: 'var(--card)' }} /><div className="h-3 rounded w-1/2" style={{ background: 'var(--card)' }} /></div>)}</div>
        : error ? <div className="text-center py-16 rounded-2xl border" style={{ borderColor: 'var(--border)' }}><p className="mb-3 text-sm" style={{ color: 'var(--muted)' }}>{error}</p><button onClick={fetchData} className="px-4 py-2 rounded-full text-sm font-semibold text-white" style={{ background: 'var(--accent)' }}>Try again</button></div>
        : videos.length === 0 ? <div className="text-center py-16 rounded-2xl border" style={{ borderColor: 'var(--border)' }}><p className="text-lg font-semibold mb-1">No videos found</p><p className="text-sm" style={{ color: 'var(--muted)' }}>Try another category or upload the first video.</p><Link to="/upload" className="inline-block mt-4 px-4 py-2 rounded-full text-sm text-white" style={{ background: 'var(--accent)' }}>Upload video</Link></div>
        : <div className="video-grid">{videos.map(video => <VideoCard key={video._id} video={video} />)}</div>}
      </section>
    </div>
  );
};

export default Home;
