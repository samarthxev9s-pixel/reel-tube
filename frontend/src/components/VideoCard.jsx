import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const formatViews = (num = 0) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return Number(num).toLocaleString();
};

const timeAgo = (date) => {
  if (!date) return '';
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 1000));
  if (!Number.isFinite(seconds)) return '';
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)} days ago`;
  return new Date(date).toLocaleDateString();
};

const VideoCard = ({ video }) => {
  const { theme } = useTheme();
  const channel = video.user?.channelName || video.user?.username || 'ReelTube creator';
  const fallbackThumbnail = 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800';
  return (
    <article className="video-card group min-w-0">
      <Link to={`/watch/${video._id}`} className="block">
        <div className="relative aspect-video rounded-xl overflow-hidden mb-3" style={{ backgroundColor: theme.card }}>
          <img src={video.thumbnail || fallbackThumbnail} alt={video.title} loading="lazy"
            onError={(e) => { e.currentTarget.src = fallbackThumbnail; }}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
          <span className="absolute bottom-2 right-2 bg-black/85 text-white text-[11px] font-medium px-1.5 py-0.5 rounded">{video.duration || '0:00'}</span>
          {video.isShort && <span className="absolute top-2 left-2 text-[10px] px-2 py-1 rounded-full font-bold text-white" style={{ background: theme.accent }}>SHORT</span>}
        </div>
      </Link>
      <div className="flex gap-3 items-start">
        <Link to={video.user?._id ? `/channel/${video.user._id}` : '/'} className="flex-shrink-0">
          <img src={video.user?.avatar || 'https://ui-avatars.com/api/?name=RT&background=27272a&color=fff'}
            alt={channel} loading="lazy" className="w-9 h-9 rounded-full object-cover" />
        </Link>
        <div className="min-w-0 flex-1">
          <Link to={`/watch/${video._id}`} className="block">
            <h3 className="font-semibold text-sm leading-5 line-clamp-2" style={{ color: theme.text }}>{video.title}</h3>
          </Link>
          <Link to={video.user?._id ? `/channel/${video.user._id}` : '/'} className="text-xs mt-1 block hover:underline" style={{ color: theme.muted }}>{channel}</Link>
          <p className="text-xs" style={{ color: theme.muted }}>{formatViews(video.views)} views{video.createdAt ? ` · ${timeAgo(video.createdAt)}` : ''}</p>
        </div>
      </div>
    </article>
  );
};

export default VideoCard;
