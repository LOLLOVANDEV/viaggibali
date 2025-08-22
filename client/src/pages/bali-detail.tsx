
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function BaliDetail() {

  const handleContactSubmit = () => {
    const whatsappMessage = `Ciao! ti contatto per il pacchetto bali! posso avere piu' info?`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/13658968779?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
  };

  const itineraryDays = [
    {
      day: 1,
      title: "Arrivo a Denpasar",
      description: "Arrivo all'aeroporto di Denpasar, incontro con la guida e trasferimento al resort a Ubud. Sistemazione e pomeriggio libero per il relax.",
      meals: "Cena"
    },
    {
      day: 2,
      title: "Ubud - Tempi e Risaie",
      description: "Visita del Tempio di Tirta Empul con le sue acque sacre, Tegallalang Rice Terrace con le spettacolari risaie a terrazza. Pomeriggio dedicato al centro di Ubud e il mercato locale.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 3,
      title: "Ubud - Cultura e Natura",
      description: "Visita del Monkey Forest Sanctuary, Palazzo Reale di Ubud, Goa Gajah (Elephant Cave). Pomeriggio libero per shopping o trattamenti spa tradizionali.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 4,
      title: "Ubud - Vulcano Batur",
      description: "Escursione al Monte Batur per l'alba (facoltativa). Visita del villaggio tradizionale di Penglipuran e del Tempio di Besakih, il più sacro di Bali.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 5,
      title: "Ubud - Kintamani",
      description: "Visita di Kintamani con vista panoramica sul lago Batur e il vulcano. Sosta alle piantagioni di caffè per degustazione del famoso Kopi Luwak.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 6,
      title: "Ubud - Tanah Lot",
      description: "Trasferimento sulla costa ovest. Visita del tempio Tanah Lot costruito su uno scoglio nel mare, uno dei templi più fotografati di Bali. Tramonto spettacolare.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 7,
      title: "Jimbaran - Uluwatu",
      description: "Trasferimento a Jimbaran. Visita del tempio Uluwatu arroccato su una scogliera con vista panoramica. Spettacolo di danza Kecak al tramonto.",
      meals: "Colazione"
    },
    {
      day: 8,
      title: "Jimbaran - Relax",
      description: "Giornata libera per relax sulla spiaggia di Jimbaran, famosa per i suoi ristoranti di pesce. Possibilità di sport acquatici o shopping.",
      meals: "Colazione"
    },
    {
      day: 9,
      title: "Jimbaran - Relax",
      description: "Altra giornata di relax. Possibilità di escursioni alle isole Gili o Nusa Penida (facoltative).",
      meals: "Colazione"
    },
    {
      day: 10,
      title: "Jimbaran - Relax",
      description: "Ultimo giorno di relax al resort. Tempo libero per godersi le strutture del resort o fare acquisti di souvenir.",
      meals: "Colazione"
    },
    {
      day: 11,
      title: "Jimbaran - Seminyak",
      description: "Trasferimento a Seminyak per le ultime ore a Bali. Visita della vivace zona con i suoi beach club e boutique.",
      meals: "Colazione"
    },
    {
      day: 12,
      title: "Seminyak - Relax",
      description: "Giornata libera a Seminyak, tra spiagge trendy, shopping e vita notturna.",
      meals: "Colazione"
    },
    {
      day: 13,
      title: "Seminyak - Relax",
      description: "Ultimo giorno completo a Bali. Tempo libero per rilassarsi o completare gli acquisti.",
      meals: "Colazione"
    },
    {
      day: 14,
      title: "Partenza",
      description: "Trasferimento all'aeroporto per il volo di ritorno in Italia.",
      meals: "Colazione"
    }
  ];

  const highlights = [
    "Ubud e le risaie terrazzate",
    "Templi sacri di Bali",
    "Tanah Lot al tramonto",
    "Vulcano Monte Batur",
    "Danza Kecak tradizionale",
    "Spiagge di Jimbaran",
    "Seminyak beach club",
    "Resort 4*/5* di lusso"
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
            <span className="text-gray-900">Bali Luxury Tour</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-96">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.4), rgba(14, 165, 233, 0.4)), url('https://i.imgur.com/89Ihs5Q.jpg')`
          }}
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Bali Luxury Tour
            </h1>
            <p className="text-xl md:text-2xl font-light">
              14 giorni - Resort 4*/5* in BB - Esperienza Premium
            </p>
            <div className="mt-6">
              <span className="bg-warm-orange text-white px-6 py-3 rounded-lg text-2xl font-bold">
                DA 1490 €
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Bali Luxury Tour: 14 giorni di pura magia</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Un viaggio di lusso che vi porterà alla scoperta di tutti gli aspetti più affascinanti di Bali: dalla spiritualità di Ubud alle spiagge glamour di Seminyak.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Inizierete nel cuore culturale di Ubud, circondati da risaie terrazzate e templi millenari, per poi scoprire i vulcani attivi e i paesaggi mozzafiato dell'isola degli dei.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Concluderete con giorni di puro relax nelle zone balneari più esclusive, tra resort di lusso, beach club alla moda e tramonti indimenticabili.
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
                    "https://digital.ihg.com/is/image/ihg/intercontinental-bali-9719167392-2x1",
                    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEidgEa1Apupk0huaEZRKdBCl7osyY6cyYjwoW4LZ7KsIxmMeAQOzAqw175MdXyPk0eLrte7ZhVDbv51EfGGu7GwgpOKfwErFtlp6r8Ne4PMdFh-KD_MNMoh_2QCfWg2ikGp7V7ZPmv3jo6b/s1024/Tempio+sul+lago+di+Ulun+Danu+Beratan-Bali.JPG",
                    "https://www.innviaggithailandia.com/wp-content/uploads/2019/10/bali.jpeg",
                    "https://images.lonelyplanetitalia.it/static/places/bali-32.jpg?q=90&p=social&s=6457ebdf1c282fa7dd2547fa5fc53281",
                    "https://gimli.freetls.fastly.net/vivitravels/content/1024x680/destinazioni/stati/indonesia/citta/bali/viaggi/6f4c3e47-b03d-4615-89b7-8473f1494b4d/images/indonesia-bali-tirta-empul-temple.jpg",
                    "https://www.viaggidelgenio.it/wp-content/uploads/2023/04/4-7.jpg"
                  ].map((img, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden">
                      <img 
                        src={img} 
                        alt={`Bali ${index + 1}`}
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
                    <p className="text-gray-600">Bali, Indonesia</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Durata:</span>
                    <p className="text-gray-600">14 giorni / 13 notti</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Sistemazione:</span>
                    <p className="text-gray-600">Resort 4*/5* in BB</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Include:</span>
                    <ul className="text-gray-600 text-sm space-y-1 mt-1">
                      <li>• Guide locali esperte</li>
                      <li>• Trasferimenti privati</li>
                      <li>• Tutte le escursioni</li>
                      <li>• Spettacolo danza Kecak</li>
                      <li>• Resort di lusso</li>
                    </ul>
                  </div>
                  <div className="border-t pt-4">
                    <div className="text-center">
                      <span className="text-3xl font-bold text-warm-orange">DA 1490 €</span>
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
