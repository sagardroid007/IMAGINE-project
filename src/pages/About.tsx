import { Sparkles, Users, Trophy, Heart, Palette, Globe } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const About = () => {
  const features = [
    {
      icon: Palette,
      title: 'Digital Art Platform',
      description: 'A dedicated space for digital artists to showcase their creative masterpieces and connect with art enthusiasts worldwide.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Built by artists, for artists. Our community votes, shares feedback, and celebrates creativity together.'
    },
    {
      icon: Trophy,
      title: 'Recognition System',
      description: 'Top-rated artworks gain recognition through our democratic voting system and featured artist spotlights.'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Connect with artists from around the world and discover diverse artistic styles and techniques.'
    }
  ];

  const stats = [
    { label: 'Active Artists', value: '2,500+' },
    { label: 'Artworks Uploaded', value: '15,000+' },
    { label: 'Community Votes', value: '250,000+' },
    { label: 'Countries Represented', value: '75+' }
  ];

  const team = [
    {
      name: 'Sarah Chen',
      role: 'Founder & Creative Director',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150',
      bio: 'Digital artist with 10+ years experience in the creative industry.'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Lead Developer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      bio: 'Full-stack developer passionate about bringing art and technology together.'
    },
    {
      name: 'Emily Watson',
      role: 'Community Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      bio: 'Art curator and community builder dedicated to fostering creative connections.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-gallery-bg">
      <div className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-6">
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-accent" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About IMAGINE</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We're on a mission to democratize digital art by creating a platform where creativity meets community, 
              and every artist has the opportunity to shine.
            </p>
          </div>
        </div>

        {/* Mission Statement */}
        <Card className="mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl mb-4">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground text-center max-w-4xl mx-auto leading-relaxed">
              IMAGINE was born from the belief that every digital artist deserves a platform to showcase their work, 
              receive genuine feedback, and build meaningful connections within a supportive creative community. 
              We've created an interactive space where art meets technology, enabling artists to not just display 
              their work, but engage with audiences who truly appreciate digital creativity.
            </p>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">What Makes Us Special</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="w-12 h-12 mx-auto mb-4 text-accent" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Growing Community</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <Badge variant="secondary">{member.role}</Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{member.bio}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl mb-4">Our Values</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <Heart className="w-8 h-8 mx-auto mb-3 text-accent" />
                <h3 className="font-semibold mb-2">Authenticity</h3>
                <p className="text-sm text-muted-foreground">We celebrate genuine artistic expression and original creativity.</p>
              </div>
              <div>
                <Users className="w-8 h-8 mx-auto mb-3 text-accent" />
                <h3 className="font-semibold mb-2">Community</h3>
                <p className="text-sm text-muted-foreground">Building connections and fostering support among artists.</p>
              </div>
              <div>
                <Trophy className="w-8 h-8 mx-auto mb-3 text-accent" />
                <h3 className="font-semibold mb-2">Excellence</h3>
                <p className="text-sm text-muted-foreground">Striving for the highest quality in both art and platform experience.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;