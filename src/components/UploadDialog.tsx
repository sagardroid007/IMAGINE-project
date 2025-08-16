import { useState } from 'react';
import { Upload, X, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';

interface UploadDialogProps {
  onUpload: (photo: { title: string; artist: string; imageUrl: string }) => void;
}

export const UploadDialog = ({ onUpload }: UploadDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && artist && imagePreview) {
      onUpload({
        title,
        artist,
        imageUrl: imagePreview // In a real app, this would be uploaded to a server
      });
      // Reset form
      setTitle('');
      setArtist('');
      setImageFile(null);
      setImagePreview('');
      setIsOpen(false);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="upload" size="lg" className="gap-2">
          <Upload className="w-5 h-5" />
          Submit Your Art
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Submit Your Painted Photo</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Artwork Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your artwork title"
              className="bg-gallery-bg border-gallery-border"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="artist">Artist Name</Label>
            <Input
              id="artist"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="Enter your name"
              className="bg-gallery-bg border-gallery-border"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Upload Photo</Label>
            {!imagePreview ? (
              <div className="border-2 border-dashed border-gallery-border rounded-lg p-8 text-center hover:border-accent transition-colors">
                <Image className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">Click to upload your painted photo</p>
                <input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  required
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('image')?.click()}
                >
                  Choose File
                </Button>
              </div>
            ) : (
              <Card className="relative overflow-hidden">
                <CardContent className="p-0 relative">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-64 object-cover"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={clearImage}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="upload"
              className="flex-1"
              disabled={!title || !artist || !imagePreview}
            >
              Submit Entry
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};