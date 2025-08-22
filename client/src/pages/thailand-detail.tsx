
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ThailandDetail() {

  const handleContactSubmit = () => {
    const whatsappMessage = `Ciao! ti contatto per il pacchetto thailandia! posso avere piu' info?`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/13658968779?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
  };

  const itineraryDays = [
    {
      day: 1,
      title: "Arrivo a Bangkok",
      description: "Arrivo all'aeroporto internazionale di Bangkok, incontro con un nostro incaricato e trasferimento privato in hotel. Resto della giornata libera per il relax e prima esplorazione della capitale.",
      meals: "Cena"
    },
    {
      day: 2,
      title: "Bangkok City Tour",
      description: "Visita del Grand Palace, Wat Pho con il Buddha sdraiato, Wat Arun (Tempio dell'Alba). Pomeriggio dedicato ai mercati galleggianti e shopping nei mercati locali.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 3,
      title: "Bangkok - Ayutthaya - Bangkok",
      description: "Escursione all'antica capitale Ayutthaya, patrimonio UNESCO. Visita delle rovine dei templi e del palazzo reale. Rientro a Bangkok nel pomeriggio.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 4,
      title: "Bangkok - Koh Samui",
      description: "Trasferimento all'aeroporto e volo per Koh Samui. Arrivo e trasferimento al resort. Pomeriggio libero per relax in spiaggia.",
      meals: "Colazione"
    },
    {
      day: 5,
      title: "Koh Samui - Relax",
      description: "Giornata libera per godere delle splendide spiagge di Koh Samui. Possibilità di escursioni facoltative o trattamenti spa.",
      meals: "Colazione"
    },
    {
      day: 6,
      title: "Koh Samui - Escursione Ang Thong",
      description: "Escursione al Parco Nazionale Marino di Ang Thong. Snorkeling, kayak e visita alle isole paradisiache dell'arcipelago.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 7,
      title: "Koh Samui - Bangkok",
      description: "Mattinata libera per relax in spiaggia. Trasferimento all'aeroporto e volo per Bangkok. Pernottamento near airport.",
      meals: "Colazione"
    },
    {
      day: 8,
      title: "Bangkok - Partenza",
      description: "Trasferimento all'aeroporto per il volo di ritorno in Italia.",
      meals: "Colazione"
    }
  ];

  const highlights = [
    "Bangkok e i suoi templi dorati",
    "Grand Palace e Wat Pho",
    "Ayutthaya patrimonio UNESCO",
    "Mercati galleggianti tradizionali",
    "Koh Samui spiagge paradisiache",
    "Parco Marino Ang Thong",
    "Guide locali in italiano",
    "Resort 4* sul mare"
  ];

  return (
    <div className="font-inter bg-gray-50 min-h-screen">
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
                <div className="flex items-center cursor-pointer">
                  <img 
                    src="https://i.imgur.com/pbf2vkO.png" 
                    alt="Logo viaggibali.it" 
                    className="h-10 w-10 mr-3"
                  />
                  <span className="text-2xl font-bold text-deep-blue">viaggibali.it</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center text-sm text-gray-500">
            <Link href="/" className="hover:text-tropical-blue">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Estate in Thailandia</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-96">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.4), rgba(14, 165, 233, 0.4)), url('https://i.imgur.com/lNMQs68.jpg')`
          }}
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Estate in Thailandia
            </h1>
            <p className="text-xl md:text-2xl font-light">
              Bangkok, Ayutthaya e Koh Samui - 8 giorni - Resort 4*
            </p>
            <div className="mt-6">
              <span className="bg-warm-orange text-white px-6 py-3 rounded-lg text-2xl font-bold">
                DA 1590 €
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            
            {/* Package Description */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Estate in Thailandia: Bangkok, Ayutthaya e Koh Samui</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Un viaggio perfetto per scoprire l'essenza della Thailandia: dalla vibrante Bangkok con i suoi templi dorati alle spiagge paradisiache di Koh Samui.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Inizierete dalla capitale, esplorando i magnifici templi, il Grand Palace e l'antica città di Ayutthaya, patrimonio dell'umanità UNESCO.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Proseguirete verso l'isola di Koh Samui, dove potrete rilassarvi su spiagge da sogno e esplorare il Parco Nazionale Marino di Ang Thong con le sue acque cristalline e paesaggi mozzafiato.
                </p>
              </CardContent>
            </Card>

            {/* Highlights */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Highlights del Viaggio</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-tropical-blue rounded-full mr-3"></div>
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Itinerary */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Programma di Viaggio</h3>
                <div className="space-y-6">
                  {itineraryDays.map((day) => (
                    <div key={day.day} className="border-l-4 border-tropical-blue pl-4">
                      <div className="flex items-center mb-2">
                        <div className="bg-tropical-blue text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                          {day.day}
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900">{day.title}</h4>
                      </div>
                      <p className="text-gray-700 mb-2">{day.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Gallery */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Gallery</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    "https://imgur.com/Ttt7OzM.jpg",
                    "https://imgur.com/UkS6Re4.jpg",
                    "https://images.lonelyplanetitalia.it/static/places/thailandia-206.jpg?q=90&p=2400%7C1350%7Cmax&s=6334bd2e375ea4f1dd037488a3632fde",
                    "https://cdn.turistipercaso.it/media?src=/uploads/2021/11/thailandia-1.jpg&sharpen&save-as=webp&aspect-ratio=16:9&crop-to-fit&w=610&q=60",
                    "https://www.goasia.it/wp-content/uploads/sites/53/2022/04/ayutthaya-g2e5d93baf_1280-1140x760.jpg",
                    "https://img.freepik.com/foto-gratuito/landmark-pagoda-nel-parco-nazionale-di-doi-inthanon-a-chiang-mai-thailandia_335224-779.jpg"
                  ].map((img, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden">
                      <img 
                        src={img} 
                        alt={`Thailandia ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            
            {/* Package Details */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Dettagli del Pacchetto</h3>
                <div className="space-y-4">
                  <div>
                    <span className="font-semibold text-gray-700">Destinazione:</span>
                    <p className="text-gray-600">Thailandia</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Durata:</span>
                    <p className="text-gray-600">8 giorni / 7 notti</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Sistemazione:</span>
                    <p className="text-gray-600">Resort 4* in BB</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Include:</span>
                    <ul className="text-gray-600 text-sm space-y-1 mt-1">
                      <li>• Guide in italiano</li>
                      <li>• Trasferimenti privati</li>
                      <li>• Tutte le visite guidate</li>
                      <li>• Voli interni</li>
                      <li>• Escursione Ang Thong</li>
                    </ul>
                  </div>
                  <div className="border-t pt-4">
                    <div className="text-center">
                      <span className="text-3xl font-bold text-warm-orange">DA 1590 €</span>
                      <p className="text-sm text-gray-500">per persona</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Button */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Richiedi Informazioni</h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Contattaci per ricevere maggiori informazioni su questo viaggio
                </p>
                
                <Button 
                  onClick={handleContactSubmit}
                  className="w-full bg-gradient-to-r from-tropical-blue to-emerald hover:from-deep-blue hover:to-tropical-blue text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
                  data-testid="button-contact-submit"
                >
                  <i className="fab fa-whatsapp text-lg mr-2"></i>
                  Richiedi Info
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
