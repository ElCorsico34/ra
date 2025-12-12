import React, { useState } from 'react';
import { Music, Users, Radio, Disc3, Menu, X, ExternalLink, Play, Pause } from 'lucide-react';

const RARecordsWebsite = () => {
  const [currentPage, setCurrentPage] = useState('accueil');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [playingTrack, setPlayingTrack] = useState(null);

  const artists = [
    {
      id: 1,
      name: "Lil Vinewood",
      photo: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop",
      description: "Rappeur emblématique de Los Santos, Lil Vinewood apporte un son unique mêlant trap moderne et influences West Coast. Signé chez RA Records depuis 2023.",
      genre: "Trap / Hip-Hop"
    },
    {
      id: 2,
      name: "Sandy Shores MC",
      photo: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
      description: "Originaire du désert, Sandy Shores MC raconte la vie difficile du comté de Blaine avec des lyrics percutants et un flow incisif.",
      genre: "Rap Conscient"
    },
    {
      id: 3,
      name: "Paleto Bay Dreams",
      photo: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b1?w=400&h=400&fit=crop",
      description: "Duo R&B qui apporte une touche de douceur au catalogue RA Records. Leurs mélodies envoûtantes conquièrent toute la ville.",
      genre: "R&B / Soul"
    },
    {
      id: 4,
      name: "Grove Street Legend",
      photo: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop",
      description: "Vétéran de la scène underground de Los Santos, il représente l&apos;authenticité et l&apos;histoire du rap de rue avec passion.",
      genre: "Gangsta Rap"
    }
  ];

  const tracks = [
    {
      id: 1,
      title: "Los Santos Nights",
      artist: "Lil Vinewood",
      duration: "3:24",
      cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Desert Storm",
      artist: "Sandy Shores MC",
      duration: "4:12",
      cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Midnight Cruise",
      artist: "Paleto Bay Dreams",
      duration: "3:45",
      cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Grove Life",
      artist: "Grove Street Legend",
      duration: "3:58",
      cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop"
    },
    {
      id: 5,
      title: "Vinewood Boulevard",
      artist: "Lil Vinewood",
      duration: "3:11",
      cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop"
    },
    {
      id: 6,
      title: "Island Vibes",
      artist: "Paleto Bay Dreams",
      duration: "4:02",
      cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop"
    }
  ];

  const NavButton = ({ page, icon: Icon, label }) => (
    <button
      onClick={() => {
        setCurrentPage(page);
        setMobileMenuOpen(false);
      }}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
        currentPage === page
          ? 'bg-purple-600 text-white'
          : 'text-gray-300 hover:bg-gray-800'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );

  const AccueilPage = () => (
    <div className="space-y-12">
      <div className="relative h-96 rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&h=400&fit=crop"
          alt="Studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end">
          <div className="p-8 w-full">
            <h1 className="text-5xl font-bold mb-4">RA RECORDS</h1>
            <p className="text-xl text-gray-300 mb-6">Le studio d&apos;enregistrement référence de Los Santos</p>
            <a
              href="https://discord.gg/3PuMpPrN5C"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Nous contacter
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-600 transition-colors">
          <Music className="w-12 h-12 text-purple-500 mb-4" />
          <h3 className="text-xl font-bold mb-2">Production Professionnelle</h3>
          <p className="text-gray-400">Équipement de pointe pour des enregistrements de qualité studio</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-600 transition-colors">
          <Users className="w-12 h-12 text-purple-500 mb-4" />
          <h3 className="text-xl font-bold mb-2">Artistes Talentueux</h3>
          <p className="text-gray-400">Un roster d&apos;artistes diversifiés et authentiques</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-600 transition-colors">
          <Radio className="w-12 h-12 text-purple-500 mb-4" />
          <h3 className="text-xl font-bold mb-2">Radio Live 24/7</h3>
          <p className="text-gray-400">Écoutez nos artistes en direct sur notre radio</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-8 rounded-xl border border-purple-500/30">
        <h2 className="text-3xl font-bold mb-4">Rejoignez RA Records</h2>
        <p className="text-gray-300 mb-6">
          Vous êtes un artiste talentueux à la recherche d&apos;un label qui croit en votre potentiel ?  
          RA Records est toujours à l&apos;écoute de nouveaux talents. Contactez-nous sur Discord pour discuter de votre projet musical.
        </p>
        <a
          href="https://discord.gg/3PuMpPrN5C"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Discord RA Records
          <ExternalLink size={20} />
        </a>
      </div>
    </div>
  );

  const ArtistesPage = () => (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Nos Artistes</h1>
        <p className="text-gray-400 text-lg">Découvrez les talents qui font vibrer Los Santos</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {artists.map((artist) => (
          <div key={artist.id} className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-purple-600 transition-all hover:scale-105">
            <div className="h-64 overflow-hidden">
              <img
                src={artist.photo}
                alt={artist.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl font-bold">{artist.name}</h3>
                <span className="bg-purple-600 px-3 py-1 rounded-full text-sm">{artist.genre}</span>
              </div>
              <p className="text-gray-400 leading-relaxed">{artist.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const RadioPage = () => (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">RA Radio Live</h1>
        <p className="text-gray-400 text-lg">Écoutez nos sessions live en direct sur Twitch</p>
      </div>

      <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
        <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center mb-6 border-2 border-purple-600/30">
          <div className="text-center p-4">
            <Radio className="w-24 h-24 text-purple-500 mx-auto mb-4 animate-pulse" />
            <p className="text-xl text-gray-400 mb-4">Intégrez ici votre stream Twitch</p>
            <p className="text-sm text-gray-500 mb-4">Remplacez ce bloc par votre iframe Twitch</p>
            <div className="bg-gray-950 rounded p-4 text-left overflow-auto max-w-2xl mx-auto">
              <code className="text-xs text-green-400 block whitespace-pre-wrap break-all">
                {'<iframe src="https://player.twitch.tv/?channel=VOTRE_CHANNEL&parent=VOTRE_DOMAINE" frameborder="0" allowfullscreen="true" scrolling="no" height="100%" width="100%"></iframe>'}
              </code>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Radio className="text-purple-500" size={24} />
              Programme du jour
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                <span className="text-gray-400">18h00 - 20h00</span>
                <span className="font-semibold">Hip-Hop Sessions</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                <span className="text-gray-400">20h00 - 22h00</span>
                <span className="font-semibold">R&B Night</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                <span className="text-gray-400">22h00 - 00h00</span>
                <span className="font-semibold">Freestyle Live</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-3">Infos Live</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-gray-300">EN DIRECT</span>
              </div>
              <p className="text-gray-400">
                Rejoignez notre communauté sur Discord pour participer aux sessions live et interagir avec nos artistes !
              </p>
              <a
                href="https://discord.gg/3PuMpPrN5C"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Rejoindre Discord
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ExtractsPage = () => (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Extraits Sonores</h1>
        <p className="text-gray-400 text-lg">Découvrez les derniers morceaux de nos artistes</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tracks.map((track) => (
          <div key={track.id} className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-purple-600 transition-all hover:scale-105">
            <div className="relative h-48">
              <img
                src={track.cover}
                alt={track.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setPlayingTrack(playingTrack === track.id ? null : track.id)}
                className="absolute inset-0 flex items-center justify-center bg-black/50 hover:bg-black/30 transition-colors"
              >
                {playingTrack === track.id ? (
                  <Pause className="w-16 h-16 text-white" />
                ) : (
                  <Play className="w-16 h-16 text-white" />
                )}
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1">{track.title}</h3>
              <p className="text-gray-400 text-sm mb-2">{track.artist}</p>
              <div className="flex items-center justify-between">
                <span className="text-purple-400 text-sm">{track.duration}</span>
                <Disc3 className="text-gray-600" size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-8 rounded-xl border border-purple-500/30 text-center">
        <h2 className="text-2xl font-bold mb-4">Envie d&apos;enregistrer avec nous ?</h2>
        <p className="text-gray-300 mb-6">
          RA Records dispose d&apos;un studio d&apos;enregistrement professionnel équipé des dernières technologies. 
          Réservez votre session dès maintenant !
        </p>
        <a
          href="https://discord.gg/3PuMpPrN5C"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Réserver une session
          <ExternalLink size={20} />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Music className="text-purple-500" size={32} />
              <span className="text-2xl font-bold">RA RECORDS</span>
            </div>

            <div className="hidden md:flex gap-2">
              <NavButton page="accueil" icon={Music} label="Accueil" />
              <NavButton page="artistes" icon={Users} label="Artistes" />
              <NavButton page="radio" icon={Radio} label="Radio Live" />
              <NavButton page="extraits" icon={Disc3} label="Extraits" />
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-300 hover:text-white"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              <NavButton page="accueil" icon={Music} label="Accueil" />
              <NavButton page="artistes" icon={Users} label="Artistes" />
              <NavButton page="radio" icon={Radio} label="Radio Live" />
              <NavButton page="extraits" icon={Disc3} label="Extraits" />
            </div>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentPage === 'accueil' && <AccueilPage />}
        {currentPage === 'artistes' && <ArtistesPage />}
        {currentPage === 'radio' && <RadioPage />}
        {currentPage === 'extraits' && <ExtractsPage />}
      </main>

      <footer className="bg-gray-950 border-t border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Music className="text-purple-500" size={28} />
                <span className="text-xl font-bold">RA RECORDS</span>
              </div>
              <p className="text-gray-400">Le studio d&apos;enregistrement référence de Los Santos • GTA RP</p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Navigation</h3>
              <div className="space-y-2 text-gray-400">
                <p className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('accueil')}>Accueil</p>
                <p className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('artistes')}>Artistes</p>
                <p className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('radio')}>Radio Live</p>
                <p className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('extraits')}>Extraits</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">Contact</h3>
              <a
                href="https://discord.gg/3PuMpPrN5C"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                Discord RA Records
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; 2024 RA Records - Los Santos. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RARecordsWebsite;
