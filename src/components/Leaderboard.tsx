import { Trophy, Medal, Award, Crown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Photo {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
  votes: number;
}

interface LeaderboardProps {
  photos: Photo[];
}

export const Leaderboard = ({ photos }: LeaderboardProps) => {
  const topPhotos = [...photos]
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 5);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-prize-gold" />;
      case 2:
        return <Medal className="w-6 h-6 text-prize-silver" />;
      case 3:
        return <Award className="w-6 h-6 text-prize-bronze" />;
      default:
        return <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center text-sm font-bold text-muted-foreground">{rank}</div>;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-prize-gold/10 to-prize-gold/5 border-prize-gold/20';
      case 2:
        return 'bg-gradient-to-r from-prize-silver/10 to-prize-silver/5 border-prize-silver/20';
      case 3:
        return 'bg-gradient-to-r from-prize-bronze/10 to-prize-bronze/5 border-prize-bronze/20';
      default:
        return 'bg-card border-gallery-border';
    }
  };

  return (
    <Card className="bg-gradient-to-br from-card to-gallery-bg shadow-[var(--shadow-elegant)]">
      <CardHeader className="text-center pb-6">
        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent">
          Contest Leaderboard
        </CardTitle>
        <p className="text-muted-foreground">Top performing artworks</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {topPhotos.map((photo, index) => {
          const rank = index + 1;
          return (
            <div
              key={photo.id}
              className={`p-4 rounded-lg border ${getRankBg(rank)} transition-all duration-200 hover:shadow-lg`}
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  {getRankIcon(rank)}
                </div>
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    src={photo.imageUrl} 
                    alt={photo.title}
                    className="w-full h-full object-cover"
                    style={{
                      filter: 'contrast(1.1) saturate(1.1) brightness(1.05) hue-rotate(2deg)',
                      imageRendering: 'crisp-edges'
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-foreground truncate">{photo.title}</h4>
                  <p className="text-sm text-muted-foreground">by {photo.artist}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-lg font-bold text-accent">{photo.votes}</div>
                  <div className="text-xs text-muted-foreground">votes</div>
                </div>
              </div>
            </div>
          );
        })}
        {topPhotos.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Trophy className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No submissions yet. Be the first to upload!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};