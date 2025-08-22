import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

interface FormData {
  destinazione: string;
  partecipanti: string;
  durata: string;
  budget: string;
  categoria: string;
  trattamento: string;
  dataPartenza: string;
  messaggio: string;
}

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    destinazione: "",
    partecipanti: "",
    durata: "",
    budget: "",
    categoria: "",
    trattamento: "",
    dataPartenza: "",
    messaggio: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const requiredFields = ['destinazione', 'partecipanti', 'durata', 'budget', 'categoria', 'trattamento', 'dataPartenza'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof FormData]);

    if (missingFields.length > 0) {
      alert('Per favore compila tutti i campi obbligatori');
      return;
    }

    // Format date
    const formattedDate = new Date(formData.dataPartenza).toLocaleDateString('it-IT');

    // Create WhatsApp message
    const whatsappMessage = `Ciao! Ti invio i dati per il preventivo.

📍 Destinazione: ${formData.destinazione}
👥 Partecipanti: ${formData.partecipanti}
⏱ Durata: ${formData.durata}
💸 Budget: ${formData.budget}
🌟 Categoria: ${formData.categoria}
💆 Trattamento: ${formData.trattamento}
📅 Data di partenza: ${formattedDate}
🗒 Nota: ${formData.messaggio || 'Nessuna nota aggiuntiva'}

Attendo una tua risposta!`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/13658968779?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, '_blank');
  };

  const destinations = [
    { value: "Thailandia", label: "Thailandia" },
    { value: "Cambogia", label: "Cambogia" },
    { value: "Vietnam", label: "Vietnam" },
    { value: "Bali", label: "Bali" },
  ];

  const participants = [
    { value: "1 partecipante", label: "1 partecipante" },
    { value: "2 partecipanti", label: "2 partecipanti" },
    { value: "3 partecipanti", label: "3 partecipanti" },
    { value: "4 partecipanti", label: "4 partecipanti" },
    { value: "5 partecipanti", label: "5 partecipanti" },
    { value: "6 partecipanti", label: "6 partecipanti" },
    { value: "7 partecipanti", label: "7 partecipanti" },
    { value: "8 partecipanti", label: "8 partecipanti" },
    { value: "9 partecipanti", label: "9 partecipanti" },
    { value: "10 partecipanti", label: "10 partecipanti" },
    { value: "più di 10 persone", label: "più di 10 persone" },
  ];

  const durations = [
    { value: "2 giorni", label: "2 giorni" },
    { value: "5 giorni", label: "5 giorni" },
    { value: "7 giorni", label: "7 giorni" },
    { value: "10 giorni", label: "10 giorni" },
    { value: "12 giorni", label: "12 giorni" },
    { value: "14 giorni", label: "14 giorni" },
    { value: "20 giorni", label: "20 giorni" },
    { value: "25 giorni", label: "25 giorni" },
    { value: "30 giorni", label: "30 giorni" },
  ];

  const budgets = [
    { value: "massimo 1,000€", label: "massimo 1,000€" },
    { value: "massimo 2,000€", label: "massimo 2,000€" },
    { value: "massimo 3,000€", label: "massimo 3,000€" },
    { value: "massimo 4,000€", label: "massimo 4,000€" },
    { value: "massimo 5,000€", label: "massimo 5,000€" },
    { value: "più di 5,000€", label: "più di 5,000€" },
  ];

  const categories = [
    { value: "3 stelle", label: "3 stelle" },
    { value: "4 stelle", label: "4 stelle" },
    { value: "5 stelle", label: "5 stelle" },
  ];

  const treatments = [
    { value: "Pernottamento", label: "Pernottamento" },
    { value: "Pernottamento e colazione", label: "Pernottamento e colazione" },
    { value: "Mezza pensione", label: "Mezza pensione" },
    { value: "Pensione completa", label: "Pensione completa" },
    { value: "All inclusive", label: "All inclusive" },
  ];

  return (
    <div className="font-inter bg-gray-50">
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img 
                src="https://i.imgur.com/pbf2vkO.png" 
                alt="Logo viaggibali.it" 
                className="h-10 w-10 mr-3"
              />
              <span className="text-2xl font-bold text-deep-blue">viaggibali.it</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.3), rgba(14, 165, 233, 0.3)), url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
          }}
        />

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            I Tuoi Sogni di Viaggio <br />
            <span className="text-warm-orange">Diventano Realtà</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light">
            Viaggi di nozze indimenticabili e destinazioni esotiche per creare ricordi che durano una vita
          </p>
        </div>
      </section>

      {/* Quote Request Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              RICHIEDI UN PREVENTIVO GRATUITO
            </h2>
            <p className="text-lg text-soft-gray">
              Compila il modulo e riceverai un preventivo personalizzato in pochissimo tempo
            </p>
          </div>

          {/* Quote Form */}
          <div className="bg-light-gray rounded-2xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="quote-form">

              {/* Destinazione e Partecipanti */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="fas fa-map-marker-alt text-tropical-blue mr-2"></i>Destinazione
                  </Label>
                  <Select 
                    value={formData.destinazione} 
                    onValueChange={(value) => setFormData({...formData, destinazione: value})}
                    required
                  >
                    <SelectTrigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tropical-blue focus:border-transparent bg-white" data-testid="select-destinazione">
                      <SelectValue placeholder="Seleziona destinazione" />
                    </SelectTrigger>
                    <SelectContent>
                      {destinations.map((dest) => (
                        <SelectItem key={dest.value} value={dest.value}>
                          {dest.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="fas fa-users text-tropical-blue mr-2"></i>Partecipanti
                  </Label>
                  <Select 
                    value={formData.partecipanti} 
                    onValueChange={(value) => setFormData({...formData, partecipanti: value})}
                    required
                  >
                    <SelectTrigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tropical-blue focus:border-transparent bg-white" data-testid="select-partecipanti">
                      <SelectValue placeholder="Numero partecipanti" />
                    </SelectTrigger>
                    <SelectContent>
                      {participants.map((part) => (
                        <SelectItem key={part.value} value={part.value}>
                          {part.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Durata e Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="fas fa-clock text-tropical-blue mr-2"></i>Durata
                  </Label>
                  <Select 
                    value={formData.durata} 
                    onValueChange={(value) => setFormData({...formData, durata: value})}
                    required
                  >
                    <SelectTrigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tropical-blue focus:border-transparent bg-white" data-testid="select-durata">
                      <SelectValue placeholder="Seleziona durata" />
                    </SelectTrigger>
                    <SelectContent>
                      {durations.map((dur) => (
                        <SelectItem key={dur.value} value={dur.value}>
                          {dur.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="fas fa-euro-sign text-tropical-blue mr-2"></i>Budget
                  </Label>
                  <Select 
                    value={formData.budget} 
                    onValueChange={(value) => setFormData({...formData, budget: value})}
                    required
                  >
                    <SelectTrigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tropical-blue focus:border-transparent bg-white" data-testid="select-budget">
                      <SelectValue placeholder="Seleziona budget" />
                    </SelectTrigger>
                    <SelectContent>
                      {budgets.map((bud) => (
                        <SelectItem key={bud.value} value={bud.value}>
                          {bud.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Categoria e Trattamento */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="fas fa-star text-tropical-blue mr-2"></i>Categoria
                  </Label>
                  <Select 
                    value={formData.categoria} 
                    onValueChange={(value) => setFormData({...formData, categoria: value})}
                    required
                  >
                    <SelectTrigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tropical-blue focus:border-transparent bg-white" data-testid="select-categoria">
                      <SelectValue placeholder="Seleziona categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="fas fa-utensils text-tropical-blue mr-2"></i>Trattamento
                  </Label>
                  <Select 
                    value={formData.trattamento} 
                    onValueChange={(value) => setFormData({...formData, trattamento: value})}
                    required
                  >
                    <SelectTrigger className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tropical-blue focus:border-transparent bg-white" data-testid="select-trattamento">
                      <SelectValue placeholder="Seleziona trattamento" />
                    </SelectTrigger>
                    <SelectContent>
                      {treatments.map((treat) => (
                        <SelectItem key={treat.value} value={treat.value}>
                          {treat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Data di Partenza */}
              <div>
                <Label className="block text-sm font-semibold text-gray-700 mb-2">
                  <i className="fas fa-calendar-alt text-tropical-blue mr-2"></i>Data di Partenza
                </Label>
                <Input 
                  type="date" 
                  value={formData.dataPartenza}
                  onChange={(e) => setFormData({...formData, dataPartenza: e.target.value})}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tropical-blue focus:border-transparent bg-white"
                  data-testid="input-data-partenza"
                />
              </div>

              {/* Messaggio */}
              <div>
                <Label className="block text-sm font-semibold text-gray-700 mb-2">
                  <i className="fas fa-comment text-tropical-blue mr-2"></i>Messaggio aggiuntivo (opzionale)
                </Label>
                <Textarea 
                  value={formData.messaggio}
                  onChange={(e) => setFormData({...formData, messaggio: e.target.value})}
                  rows={4}
                  placeholder="Scrivi qui eventuali richieste specifiche..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tropical-blue focus:border-transparent resize-none bg-white"
                  data-testid="textarea-messaggio"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-tropical-blue to-emerald hover:from-deep-blue hover:to-tropical-blue text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                  data-testid="button-submit"
                >
                  <i className="fab fa-whatsapp text-lg md:text-2xl mr-2 md:mr-3"></i>
                  <span className="text-sm md:text-base">RICHIEDI PREVENTIVO VIA WHATSAPP</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Popular Destinations Preview */}
      <section className="py-16 bg-gradient-to-b from-white to-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Le Nostre Destinazioni Più Richieste</h2>
            <p className="text-lg text-soft-gray">Scopri le mete esotiche che i nostri clienti amano di più</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Thailandia */}
            <Link href="/thailand-tour">
              <Card className="group cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img 
                      src="https://i.imgur.com/lNMQs68.jpg" 
                      alt="Thailandia - Templi e spiagge paradisiache" 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold">Thailandia</h3>
                      <p className="text-xs opacity-90">Estate in Thailandia: Bangkok, Ayutthaya e Koh Samui - 8 giorni - Resort 4*</p>
                    </div>
                    <div className="absolute bottom-4 right-4 text-right">
                      <p className="text-warm-orange font-bold text-lg">DA 1590 €</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Bali */}
            <Link href="/bali-luxury-tour">
              <Card className="group cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img 
                      src="https://i.imgur.com/89Ihs5Q.jpg" 
                      alt="Bali - Risaie e paesaggi tropicali" 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold">Bali</h3>
                      <p className="text-xs opacity-90">Bali Tour: 14 giorni - Resort 3*/4*/5* in BB - Offerta Viaggio</p>
                    </div>
                    <div className="absolute bottom-4 right-4 text-right">
                      <p className="text-warm-orange font-bold text-lg">DA 1490 €</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Vietnam */}
            <Link href="/vietnam-discovery-tour">
              <Card className="group cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img 
                      src="https://i.imgur.com/H6WXJ8N.jpg" 
                      alt="Vietnam - Baia di Ha Long con barche tradizionali" 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold">Vietnam</h3>
                      <p className="text-xs opacity-90">Tour Vietnam & Mui Ne - 14 giorni/13 notti - dal 24 Aprile al 7 Maggio - Hotel 4* in BB - Guide ed assistenza in Italiano</p>
                    </div>
                    <div className="absolute bottom-4 right-4 text-right">
                      <p className="text-warm-orange font-bold text-lg">DA 1190 €</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Cambogia */}
            <Link href="/cambodia-tour">
              <Card className="group cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <img 
                      src="https://i.imgur.com/46QbsBh.jpg" 
                      alt="Cambogia - Complesso templare di Angkor Wat all'alba" 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold">Cambogia</h3>
                      <p className="text-xs opacity-90">Cambogia Mare e Cultura: Angkor, Phnom Penh e Sihanoukville - 10 giorni - Resort 3*/4* in BB - Offerta viaggio</p>
                    </div>
                    <div className="absolute bottom-4 right-4 text-right">
                      <p className="text-warm-orange font-bold text-lg">DA 1090 €</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep-blue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">viaggibali.it</h3>
              <p className="text-blue-200 mb-4">
                La tua agenzia di fiducia per viaggi di nozze e destinazioni esotiche in Asia.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Destinazioni</h4>
              <ul className="space-y-2 text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Thailandia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bali</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vietnam</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cambogia</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-blue-600 mt-8 pt-8 text-center text-blue-200">
            <p>&copy; 2025 viaggibali.it</p>
          </div>
        </div>
      </footer>
    </div>
  );
}