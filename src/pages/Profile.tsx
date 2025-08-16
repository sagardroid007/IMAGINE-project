import { useState } from 'react';
import { User, Edit, Camera, Trophy, Heart, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Profile = () => {
  const [user] = useState({
    name: 'Alex Rivera',
    username: '@alexrivera',
    email: 'alex.rivera@example.com',
    bio: 'Digital artist passionate about creating immersive visual experiences. Love experimenting with color and light.',
    joinedDate: 'March 2024',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    stats: {
      artworks: 12,
      votes: 156,
      followers: 234,
      following: 89
    }
  });

  const [artworks] = useState([
    {
      id: '1',
      title: 'Neon Dreams',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
      votes: 45,
      date: '2024-01-15'
    },
    {
      id: '2',
      title: 'Digital Horizon',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      votes: 32,
      date: '2024-01-10'
    },
    {
      id: '3',
      title: 'Abstract Emotions',
      imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400',
      votes: 28,
      date: '2024-01-05'
    }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-gallery-bg">
      <div className="container mx-auto px-6 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Avatar className="w-24 h-24">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
                    <p className="text-muted-foreground mb-2">{user.username}</p>
                    <Badge variant="secondary" className="mb-2">
                      <Trophy className="w-3 h-3 mr-1" />
                      Featured Artist
                    </Badge>
                  </div>
                  <Button className="gap-2">
                    <Edit className="w-4 h-4" />
                    Edit Profile
                  </Button>
                </div>
                
                <p className="text-muted-foreground mb-4 max-w-2xl">{user.bio}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{user.stats.artworks}</div>
                    <div className="text-sm text-muted-foreground">Artworks</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{user.stats.votes}</div>
                    <div className="text-sm text-muted-foreground">Total Votes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{user.stats.followers}</div>
                    <div className="text-sm text-muted-foreground">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{user.stats.following}</div>
                    <div className="text-sm text-muted-foreground">Following</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs defaultValue="artworks" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="artworks" className="gap-2">
              <Image className="w-4 h-4" />
              My Artworks
            </TabsTrigger>
            <TabsTrigger value="liked" className="gap-2">
              <Heart className="w-4 h-4" />
              Liked
            </TabsTrigger>
            <TabsTrigger value="activity" className="gap-2">
              <User className="w-4 h-4" />
              Activity
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="artworks" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artworks.map((artwork) => (
                <Card key={artwork.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square relative group">
                    <img
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="text-white text-center">
                        <h3 className="font-semibold mb-2">{artwork.title}</h3>
                        <div className="flex items-center justify-center gap-1">
                          <Heart className="w-4 h-4" />
                          <span>{artwork.votes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">{artwork.title}</CardTitle>
                    <CardDescription>
                      {new Date(artwork.date).toLocaleDateString()} • {artwork.votes} votes
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="liked" className="mt-6">
            <div className="text-center py-16">
              <Heart className="w-24 h-24 mx-auto mb-6 text-muted-foreground/50" />
              <h3 className="text-2xl font-semibold mb-4 text-muted-foreground">No liked artworks yet</h3>
              <p className="text-muted-foreground">Start exploring the gallery and like artworks that inspire you!</p>
            </div>
          </TabsContent>
          
          <TabsContent value="activity" className="mt-6">
            <div className="space-y-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <Camera className="w-8 h-8 text-accent" />
                    <div>
                      <h4 className="font-semibold">Uploaded "Neon Dreams"</h4>
                      <p className="text-sm text-muted-foreground">January 15, 2024</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <Trophy className="w-8 h-8 text-accent" />
                    <div>
                      <h4 className="font-semibold">Reached 100 total votes</h4>
                      <p className="text-sm text-muted-foreground">January 12, 2024</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <Heart className="w-8 h-8 text-accent" />
                    <div>
                      <h4 className="font-semibold">Liked "Mountain Peak" by John Smith</h4>
                      <p className="text-sm text-muted-foreground">January 10, 2024</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;