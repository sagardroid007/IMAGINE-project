import { useState } from 'react';
import { Search, Filter, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PhotoCard } from '@/components/PhotoCard';

interface Photo {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
  votes: number;
}

const Gallery = () => {
  const [photos] = useState<Photo[]>([
    {
      id: '1',
      title: 'Ocean Waves',
      artist: 'Emma Wilson',
      imageUrl: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800',
      votes: 42
    },
    {
      id: '2',
      title: 'Mountain Peak',
      artist: 'John Smith',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      votes: 35
    },
    {
      id: '3',
      title: 'City Lights',
      artist: 'Maria Garcia',
      imageUrl: 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=800',
      votes: 28
    },
    {
      id: '4',
      title: 'Forest Path',
      artist: 'Alex Chen',
      imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
      votes: 23
    },
    {
      id: '5',
      title: 'Starry Night',
      artist: 'Sophie Brown',
      imageUrl: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800',
      votes: 19
    },
    {
      id: '6',
      title: 'Desert Sunset',
      artist: 'Mike Johnson',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      votes: 15
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [votedPhotos, setVotedPhotos] = useState<Set<string>>(new Set());

  const filteredPhotos = photos.filter(photo =>
    photo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    photo.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleVote = (photoId: string) => {
    if (!votedPhotos.has(photoId)) {
      setVotedPhotos(prev => new Set(prev).add(photoId));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-gallery-bg">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Art Gallery</h1>
          <p className="text-muted-foreground text-lg">Explore our collection of digital masterpieces</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search artworks or artists..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}>
          {filteredPhotos.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              {...photo}
              rank={index < 3 ? index + 1 : undefined}
              onVote={handleVote}
              hasVoted={votedPhotos.has(photo.id)}
            />
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-24 h-24 mx-auto mb-6 text-muted-foreground/50" />
            <h3 className="text-2xl font-semibold mb-4 text-muted-foreground">No artworks found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;