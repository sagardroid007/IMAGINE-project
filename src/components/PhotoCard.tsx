import { useState } from 'react';
import { Heart, Trophy, Medal, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface PhotoCardProps {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
  votes: number;
  rank?: number;
  onVote: (id: string) => void;
  hasVoted?: boolean;
}

export const PhotoCard = ({ 
  id, 
  title, 
  artist, 
  imageUrl, 
  votes, 
  rank, 
  onVote, 
  hasVoted = false 
}: PhotoCardProps) => {
  const [isVoted, setIsVoted] = useState(hasVoted);
  const [currentVotes, setCurrentVotes] = useState(votes);

  const handleVote = () => {
    if (!isVoted) {
      setIsVoted(true);
      setCurrentVotes(prev => prev + 1);
      onVote(id);
    }
  };

  const getRankIcon = () => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-prize-gold" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-prize-silver" />;
    if (rank === 3) return <Award className="w-5 h-5 text-prize-bronze" />;
    return null;
  };

  return (
    <Card className="group overflow-hidden bg-card hover:shadow-[var(--shadow-photo)] transition-all duration-300 transform hover:-translate-y-2 border-gallery-border">
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter contrast-110 saturate-110"
          style={{
            filter: 'contrast(1.1) saturate(1.1) brightness(1.05) hue-rotate(2deg)',
            imageRendering: 'crisp-edges'
          }}
        />
        {rank && rank <= 3 && (
          <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
            {getRankIcon()}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-semibold text-lg mb-1">{title}</h3>
          <p className="text-white/80 text-sm">by {artist}</p>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Heart className={`w-4 h-4 ${isVoted ? 'fill-vote-active text-vote-active' : ''}`} />
            <span className="font-medium">{currentVotes}</span>
          </div>
          <Button 
            variant="vote" 
            size="sm"
            onClick={handleVote}
            disabled={isVoted}
            className={isVoted ? 'bg-vote-active text-accent-foreground border-vote-active' : ''}
          >
            {isVoted ? 'Voted' : 'Vote'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};