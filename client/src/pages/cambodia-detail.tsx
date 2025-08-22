
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CambodiaDetail() {

  const handleContactSubmit = () => {
    const whatsappMessage = `Ciao! ti contatto per il pacchetto cambogia! posso avere piu' info?`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/13658968779?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
  };

  const itineraryDays = [
    {
      day: 1,
      title: "Arrivo a Siem Reap",
      description: "Arrivo all'aeroporto di Siem Reap, incontro con la guida e trasferimento in hotel. Pomeriggio libero per il relax e prima esplorazione della città.",
      meals: "Cena"
    },
    {
      day: 2,
      title: "Angkor Wat e Angkor Thom",
      description: "Alba ad Angkor Wat, il più grande monumento religioso al mondo. Visita di Angkor Thom con il Bayon Temple e le sue 216 facce sorridenti, Ta Prohm avvolto dalla giungla.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 3,
      title: "Templi di Angkor",
      description: "Esplorazione dei templi meno visitati: Banteay Srei (Cittadella delle Donne), Pre Rup e East Mebon. Pomeriggio al villaggio galleggiante di Kompong Phluk.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 4,
      title: "Siem Reap - Phnom Penh",
      description: "Trasferimento via terra a Phnom Penh (6 ore). Arrivo e sistemazione in hotel. Visita del mercato centrale e prima esplorazione della capitale.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 5,
      title: "Phnom Penh City Tour",
      description: "Visita del Palazzo Reale, Pagoda d'Argento, Museo Nazionale. Pomeriggio dedicato al Killing Fields e al Tuol Sleng Museum per comprendere la storia recente del paese.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 6,
      title: "Phnom Penh - Sihanoukville",
      description: "Trasferimento a Sihanoukville, principale stazione balneare della Cambogia. Arrivo e sistemazione al resort. Pomeriggio libero in spiaggia.",
      meals: "Colazione"
    },
    {
      day: 7,
      title: "Sihanoukville - Relax",
      description: "Giornata libera per rilassarsi sulle spiagge di sabbia bianca. Possibilità di escursioni alle isole vicine o sport acquatici.",
      meals: "Colazione"
    },
    {
      day: 8,
      title: "Sihanoukville - Relax",
      description: "Altra giornata di relax al mare. Possibilità di visitare il mercato locale o godere dei servizi del resort.",
      meals: "Colazione"
    },
    {
      day: 9,
      title: "Sihanoukville - Phnom Penh",
      description: "Trasferimento a Phnom Penh. Pomeriggio libero per shopping e relax prima della partenza.",
      meals: "Colazione"
    },
    {
      day: 10,
      title: "Phnom Penh - Partenza",
      description: "Trasferimento all'aeroporto per il volo di ritorno in Italia.",
      meals: "Colazione"
    }
  ];

  const highlights = [
    "Angkor Wat patrimonio UNESCO",
    "Complesso templare di Angkor",
    "Ta Prohm e la giungla",
    "Phnom Penh capitale storica",
    "Palazzo Reale e Pagoda d'Argento",
    "Spiagge di Sihanoukville",
    "Villaggio galleggiante",
    "Guide locali specializzate"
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
            <span className="text-gray-900">Cambogia Mare e Cultura</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-96">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.4), rgba(14, 165, 233, 0.4)), url('https://i.imgur.com/46QbsBh.jpg')`
          }}
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Cambogia Mare e Cultura
            </h1>
            <p className="text-xl md:text-2xl font-light">
              Angkor, Phnom Penh e Sihanoukville - 10 giorni - Resort 3*/4*
            </p>
            <div className="mt-6">
              <span className="bg-warm-orange text-white px-6 py-3 rounded-lg text-2xl font-bold">
                DA 1090 €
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Cambogia Mare e Cultura: Angkor, Phnom Penh e Sihanoukville</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Un viaggio completo che combina i tesori culturali della Cambogia con il relax delle sue spiagge più belle.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Inizierete esplorando i magnifici templi di Angkor, patrimonio dell'umanità UNESCO, incluso il famoso Angkor Wat e il misterioso Ta Prohm avvolto dalla giungla.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Proseguirete verso Phnom Penh per scoprire la capitale e la sua storia, per concludere con giorni di puro relax sulle spiagge tropicali di Sihanoukville.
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
                    "https://blog.girolibero.it/wp-content/uploads/2018/10/cambodia-2388090.jpg",
                    "https://izitour.com/media/ckeditor/cosa-vedere-cambogia-destinazioni-migliori-angkor-wat.webp",
                    "https://www.goasia.it/wp-content/uploads/sites/53/2020/01/uscita-da-angkor-Thom-Cambogia-Angkor.jpeg",
                    "https://nbts.it/wp-content/uploads/2020/08/nbts-viaggi-cambogia-Tempio-Angkor-Wat.jpg",
                    "https://crm.mappamondo.com/WebFiles/images/zoneoperative/14/cambogia.jpg",
                    "https://www.viaggidelgenio.it/wp-content/uploads/2023/05/cambogia-Tempio-Ta-Phrom-scaled.jpg"
                  ].map((img, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden">
                      <img 
                        src={img} 
                        alt={`Cambogia ${index + 1}`}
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
                    <p className="text-gray-600">Cambogia</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Durata:</span>
                    <p className="text-gray-600">10 giorni / 9 notti</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Sistemazione:</span>
                    <p className="text-gray-600">Resort 3*/4* in BB</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Include:</span>
                    <ul className="text-gray-600 text-sm space-y-1 mt-1">
                      <li>• Guide locali specializzate</li>
                      <li>• Trasferimenti privati</li>
                      <li>• Tutti gli ingressi</li>
                      <li>• Escursione villaggio galleggiante</li>
                      <li>• 3 giorni mare Sihanoukville</li>
                    </ul>
                  </div>
                  <div className="border-t pt-4">
                    <div className="text-center">
                      <span className="text-3xl font-bold text-warm-orange">DA 1090 €</span>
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
