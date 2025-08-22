import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function VietnamDetail() {

  const handleContactSubmit = () => {
    const whatsappMessage = `Ciao! ti contatto per il pacchetto vietnam! posso avere piu' info?`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/13658968779?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
  };

  const itineraryDays = [
    {
      day: 1,
      title: "Arrivo a Saigon",
      description: "Arrivo all'aeroporto internazionale di Saigon, incontro con un nostro incaricato e trasferimento privato in hotel situato nel centro di Saigon. Eventuale tempo libero per una prima scoperta della vibrante Saigon.",
      meals: "Cena"
    },
    {
      day: 2,
      title: "Saigon – Cu Chi – Saigon",
      description: "Visita del Tunnel Cu Chi, sistema di tunnel lungo 250 km scavato durante la guerra del Vietnam. Pomeriggio visita della città con Posta Centrale, Cattedrale di Nostra Signora, Museo della Guerra e mercato di Ben Thanh.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 3,
      title: "Saigon – Ben Tre – Can Tho",
      description: "Partenza per Ben Tre, capitale del cocco in Vietnam. Esplorazione in barca dei canali, visita fabbrica caramelle al cocco, passeggiata in bicicletta tra risaie e giardini lussureggianti.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 4,
      title: "Can Tho – Hanoi",
      description: "Visita del mercato galleggiante di Cai Rang, piantagione di frutti esotici, antica casa di Binh Thuy dove fu girato 'L'amante'. Volo per Hanoi.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 5,
      title: "Visita di Hanoi",
      description: "Scoperta della capitale del Vietnam: Tempio della Letteratura, Mausoleo di Ho Chi Minh, pagoda su una colonna, museo Etnografico, lago Hoan Kiem. Spettacolo di marionette sull'acqua.",
      meals: "Colazione, Pranzo"
    },
    {
      day: 6,
      title: "Hanoi e la Baia di Halong",
      description: "Partenza per la Baia di Halong. Crociera su giunca vietnamita, visita grotte e villaggi di pescatori. Pernottamento a bordo con cabina privata.",
      meals: "Colazione, Pranzo, Cena"
    },
    {
      day: 7,
      title: "Baia di Ha Long – Hanoi",
      description: "Visita di altre grotte con sampan, possibilità di fare il bagno in spiagge deserte. Ritorno ad Hanoi nel pomeriggio.",
      meals: "Colazione, Brunch"
    },
    {
      day: 8,
      title: "Hanoi e partenza",
      description: "Tempo libero per un'ultima visita di Hanoi prima del trasferimento all'aeroporto per il volo di partenza.",
      meals: "Colazione"
    }
  ];

  const highlights = [
    "Ho Chi Minh City (Saigon) vibrante",
    "Tunnel Cu Chi storici",
    "Delta del Mekong autentico",
    "Hanoi capitale culturale",
    "Baia di Halong patrimonio UNESCO",
    "Crociera su giunca tradizionale",
    "Guide locali in italiano",
    "Esperienza gastronomica autentica"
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
            <span className="text-gray-900">Vietnam Discovery Tour</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-96">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.4), rgba(14, 165, 233, 0.4)), url('https://i.imgur.com/H6WXJ8N.jpg')`
          }}
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Vietnam Discovery Tour
            </h1>
            <p className="text-xl md:text-2xl font-light">
              8 giorni - Resort 3*/4* in BB - Offerta Viaggio
            </p>
            <div className="mt-6">
              <span className="bg-warm-orange text-white px-6 py-3 rounded-lg text-2xl font-bold">
                DA 1190 €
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Vietnam Discovery Tour: Saigon, Hanoi e Halong Bay</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Questo viaggio Vietnam Discovery Tour vi permetterà di visitare le principali località del Vietnam, da Sud a Nord.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Dalla vibrante Ho Chi Minh City (Saigon) vi sposterete sino a Can Tho, sul Delta del Mekong, per ammirare la tipica vita di questa particolare zona del Vietnam.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Volerete poi su Hanoi, la capitale politica e culturale del Vietnam, una città sorprendente e affascinante che non mancherà di meravigliarvi. In questa zona del Vietnam visiterete molte località tra cui la splendida Halong Bay, con una splendida crociera a bordo di una tipica giunca asiatica.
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
                    "https://boscolo-viaggi-res.cloudinary.com/images/w_2560,h_1563/f_auto,q_auto/v1703176560/Destinazioni/Vietnam/1_SS_Hoi_An_2131706207_atupdj/1_SS_Hoi_An_2131706207_atupdj.jpg?_i=AA",
                    "https://viaggiando.tours/wp-content/uploads/2023/08/Pagoda-Bich-Dong-Ninh-Binh-1024x681.jpg",
                    "https://media.istockphoto.com/id/624183176/it/foto/campo-di-riso-terrazzato-mu-cang-chai-vietnam.jpg?s=612x612&w=0&k=20&c=JkKLn_qx0ivLeWugbewVpmBDClrvpgAP8Hr2Pqb3_fo=",
                    "https://horizon-viaggi.b-cdn.net/wp-content/uploads/2022/06/baie-di-ha-long.jpg",
                    "https://www.gitanviaggi.it/wp-content/uploads/2023/06/Saigon-vietnam.jpg",
                    "https://www.ergoassicurazioneviaggi.it/viaggi-da-raccontare/wp-content/uploads/2016/10/Vietnam.jpg"
                  ].map((img, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden">
                      <img 
                        src={img} 
                        alt={`Vietnam ${index + 1}`}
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
                    <p className="text-gray-600">Vietnam</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Durata:</span>
                    <p className="text-gray-600">8 giorni / 7 notti</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Sistemazione:</span>
                    <p className="text-gray-600">Hotel 3*/4* in BB</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Include:</span>
                    <ul className="text-gray-600 text-sm space-y-1 mt-1">
                      <li>• Guide in italiano</li>
                      <li>• Trasferimenti privati</li>
                      <li>• Tutte le visite guidate</li>
                      <li>• Crociera Halong Bay</li>
                      <li>• Pernottamento giunca</li>
                    </ul>
                  </div>
                  <div className="border-t pt-4">
                    <div className="text-center">
                      <span className="text-3xl font-bold text-warm-orange">DA 1190 €</span>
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