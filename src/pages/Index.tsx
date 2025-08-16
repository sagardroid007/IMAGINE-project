import { useState, useEffect } from 'react';
import { Camera, Users, Trophy, Sparkles, Image, User, Info, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PhotoCard } from '@/components/PhotoCard';
import { UploadDialog } from '@/components/UploadDialog';
import { Leaderboard } from '@/components/Leaderboard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import heroImage from '@/assets/hero-bg.jpg';

interface Photo {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
  votes: number;
}

const Index = () => {
  // Load photos from localStorage on component mount
  const [photos, setPhotos] = useState<Photo[]>(() => {
    const savedPhotos = localStorage.getItem('imagine-photos');
    if (savedPhotos) {
      return JSON.parse(savedPhotos);
    }
    // Default photos if none saved
    return [
      {
        id: '2',
        title: 'Urban Canvas',
        artist: 'David Chen',
        imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        votes: 18
      },
      {
        id: '3',
        title: 'Desert Mirage',
        artist: 'Sarah Johnson',
        imageUrl: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?w=800',
        votes: 31
      }
    ];
  });

  const [votedPhotos, setVotedPhotos] = useState<Set<string>>(() => {
    const savedVotes = localStorage.getItem('imagine-voted-photos');
    return savedVotes ? new Set(JSON.parse(savedVotes)) : new Set();
  });

  // Save photos to localStorage whenever photos change
  useEffect(() => {
    localStorage.setItem('imagine-photos', JSON.stringify(photos));
  }, [photos]);

  // Save voted photos to localStorage whenever voted photos change
  useEffect(() => {
    localStorage.setItem('imagine-voted-photos', JSON.stringify(Array.from(votedPhotos)));
  }, [votedPhotos]);

  const handleVote = (photoId: string) => {
    if (!votedPhotos.has(photoId)) {
      setVotedPhotos(prev => new Set(prev).add(photoId));
      setPhotos(prev => 
        prev.map(photo => 
          photo.id === photoId 
            ? { ...photo, votes: photo.votes + 1 }
            : photo
        )
      );
    }
  };

  const handleUpload = (newPhoto: { title: string; artist: string; imageUrl: string }) => {
    const photo: Photo = {
      id: Date.now().toString(),
      ...newPhoto,
      votes: 0
    };
    setPhotos(prev => [photo, ...prev]);
  };

  const sortedPhotos = [...photos].sort((a, b) => b.votes - a.votes);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-gallery-bg to-background">
      {/* Navigation */}
      <nav className="bg-background/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-6">
          <Tabs defaultValue="home" className="w-full">
            <TabsList className="grid w-full grid-cols-5 max-w-md mx-auto">
              <TabsTrigger value="home" asChild>
                <Link to="/" className="gap-2">
                  <Sparkles className="w-4 h-4" />
                  Home
                </Link>
              </TabsTrigger>
              <TabsTrigger value="gallery" asChild>
                <Link to="/gallery" className="gap-2">
                  <Image className="w-4 h-4" />
                  Gallery
                </Link>
              </TabsTrigger>
              <TabsTrigger value="profile" asChild>
                <Link to="/profile" className="gap-2">
                  <User className="w-4 h-4" />
                  Profile
                </Link>
              </TabsTrigger>
              <TabsTrigger value="about" asChild>
                <Link to="/about" className="gap-2">
                  <Info className="w-4 h-4" />
                  About
                </Link>
              </TabsTrigger>
              <TabsTrigger value="contact" asChild>
                <Link to="/contact" className="gap-2">
                  <Mail className="w-4 h-4" />
                  Contact
                </Link>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </nav>

      {/* Hero Section */}
      <div 
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background/90 to-gallery-bg/90 bg-blend-overlay"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/60" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="mb-8">
            <Sparkles className="w-12 h-12 mx-auto mb-6 text-accent animate-pulse" />
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-accent to-foreground bg-clip-text text-transparent uppercase">
              IMAGINE
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              An interactive digital art platform where painted masterpieces come to life. 
              Upload your artistic creations, engage with the community, and showcase your imagination.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <UploadDialog onUpload={handleUpload} />
            <Button variant="outline" size="lg" className="gap-2" asChild>
              <Link to="/gallery">
                <Users className="w-5 h-5" />
                View Gallery
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <Camera className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-2">Create & Share</h3>
              <p className="text-muted-foreground">Upload your digital paintings and share your artistic vision</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-2">Community Voting</h3>
              <p className="text-muted-foreground">Let the community decide the winners through democratic voting</p>
            </div>
            <div className="text-center">
              <Trophy className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-2">Win Prizes</h3>
              <p className="text-muted-foreground">Top voted submissions receive recognition and prizes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Gallery */}
          <div className="lg:col-span-3">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Featured Artworks</h2>
              <p className="text-muted-foreground text-lg">Discover stunning digital paintings from our creative community</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {sortedPhotos.map((photo, index) => (
                <PhotoCard
                  key={photo.id}
                  {...photo}
                  rank={index < 3 ? index + 1 : undefined}
                  onVote={handleVote}
                  hasVoted={votedPhotos.has(photo.id)}
                />
              ))}
            </div>

            {photos.length === 0 && (
              <div className="text-center py-16">
                <Camera className="w-24 h-24 mx-auto mb-6 text-muted-foreground/50" />
                <h3 className="text-2xl font-semibold mb-4 text-muted-foreground">No artworks yet</h3>
                <p className="text-muted-foreground mb-8">Be the first artist to share your digital painting!</p>
                <UploadDialog onUpload={handleUpload} />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Leaderboard photos={photos} />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-lg font-semibold mb-2">Imagine-Image Interactive Engine</p>
          <p className="opacity-80">Where imagination meets digital artistry</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;