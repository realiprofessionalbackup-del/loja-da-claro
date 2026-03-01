/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, 
  Truck, 
  ShieldCheck, 
  MapPin, 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp,
  Store,
  Award,
  Zap,
  Instagram,
  UserCheck,
  Timer,
  AlertTriangle,
  TrendingDown
} from 'lucide-react';

// --- Constants & Types ---

const WHATSAPP_NUMBER = "5573999999999"; // Placeholder number for Eunápolis store

interface Product {
  id: number;
  name: string;
  images: string[];
  oldPrice: number;
  newPrice: number;
  installments: number;
  installmentValue: number;
  specs?: {
    screen: string;
    storage: string;
    ram: string;
    camera: string;
    battery: string;
  };
  highlight?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Xiaomi Redmi A5 Preto 128GB 4GB Ram Midnight Black Global",
    images: [
      "https://i.ibb.co/MxdSzfZV/Whats-App-Image-2026-03-01-at-17-24-04-1.jpg",
      "https://i.ibb.co/tMKnSywY/Whats-App-Image-2026-03-01-at-17-24-04-2.jpg",
      "https://i.ibb.co/7xkrtwmh/Whats-App-Image-2026-03-01-at-17-24-04.jpg"
    ],
    oldPrice: 1299.00,
    newPrice: 889.00,
    installments: 10,
    installmentValue: 88.90,
    highlight: true,
    specs: {
      screen: '6.88"',
      storage: '128GB',
      ram: '4GB',
      camera: '32MP',
      battery: '5.200mAh'
    }
  },
  {
    id: 2,
    name: "Smartphone Premium 256GB 8GB RAM",
    images: [
      "https://i.ibb.co/4n4LMGPY/Whats-App-Image-2026-03-01-at-17-41-54-3.jpg",
      "https://i.ibb.co/qFhZr69H/Whats-App-Image-2026-03-01-at-17-41-54-2.jpg",
      "https://i.ibb.co/qF9xGx5c/Whats-App-Image-2026-03-01-at-17-41-54.jpg"
    ],
    oldPrice: 1699.00,
    newPrice: 1499.00,
    installments: 10,
    installmentValue: 149.90,
    specs: {
      screen: '6.72"',
      storage: '256GB',
      ram: '8GB',
      camera: '50MP',
      battery: '6.000mAh'
    }
  },
  {
    id: 3,
    name: "Motorola G15 Verde 256GB (4GB + 8GB RAM Boost)",
    images: [
      "https://i.ibb.co/5WqZWf7X/Whats-App-Image-2026-03-01-at-17-54-34.jpg",
      "https://i.ibb.co/dsz1sKC8/Whats-App-Image-2026-03-01-at-17-54-35-1.jpg",
      "https://i.ibb.co/PGhMNPRh/Whats-App-Image-2026-03-01-at-17-54-35.jpg"
    ],
    oldPrice: 1299.00,
    newPrice: 989.90,
    installments: 10,
    installmentValue: 98.99,
    specs: {
      screen: '6.7" FHD+',
      storage: '256GB',
      ram: '4GB + 8GB Boost',
      camera: '50MP AI',
      battery: '5.200mAh'
    }
  }
];

// --- Components ---

const WhatsAppButton = ({ text, message, className }: { text: string, message: string, className?: string }) => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg ${className}`}
    >
      <MessageCircle size={24} />
      {text}
    </a>
  );
};

const ProductCard = ({ product }: { product: Product, key?: React.Key }) => {
  const [showSpecs, setShowSpecs] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`bg-white rounded-3xl overflow-hidden border ${product.highlight ? 'border-red-500 ring-4 ring-red-100 shadow-2xl' : 'border-gray-100 shadow-xl'}`}
    >
      {product.highlight && (
        <div className="bg-red-600 text-white text-center py-2 font-bold uppercase tracking-widest text-sm">
          🔥 Oferta Principal 🔥
        </div>
      )}
      
      <div className="relative aspect-[3/4] overflow-hidden group bg-gray-50">
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentImageIndex}
            src={product.images[currentImageIndex]} 
            alt={`${product.name} - Imagem ${currentImageIndex + 1}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {product.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-colors z-10"
            >
              <ChevronDown size={20} className="rotate-90" />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-colors z-10"
            >
              <ChevronDown size={20} className="-rotate-90" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {product.images.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 h-2 rounded-full transition-all ${i === currentImageIndex ? 'bg-red-600 w-4' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full font-bold text-sm z-10">
          -{Math.round((1 - product.newPrice / product.oldPrice) * 100)}%
        </div>
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-gray-900 leading-tight">{product.name}</h3>
        
        <div className="space-y-1">
          <p className="text-gray-400 line-through text-sm">De R$ {product.oldPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <p className="text-3xl font-black text-red-600">
            POR R$ {product.newPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-gray-600 font-medium">
            ou {product.installments}x de <span className="text-gray-900 font-bold">R$ {product.installmentValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 text-amber-600 font-bold text-sm bg-amber-50 p-2 rounded-lg">
          <Clock size={16} />
          ⚠ Enquanto durar o estoque
        </div>

        {product.specs && (
          <div className="border-t border-gray-100 pt-4">
            <button 
              onClick={() => setShowSpecs(!showSpecs)}
              className="flex items-center justify-between w-full text-gray-700 font-semibold hover:text-red-600 transition-colors"
            >
              VER ESPECIFICAÇÕES
              {showSpecs ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            <AnimatePresence>
              {showSpecs && (
                <motion.ul 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-3 space-y-2 text-sm text-gray-600 overflow-hidden"
                >
                  <li className="flex justify-between border-b border-gray-50 py-1"><span>Tela:</span> <span className="font-bold">{product.specs.screen}</span></li>
                  <li className="flex justify-between border-b border-gray-50 py-1"><span>Memória:</span> <span className="font-bold">{product.specs.storage}</span></li>
                  <li className="flex justify-between border-b border-gray-50 py-1"><span>RAM:</span> <span className="font-bold">{product.specs.ram}</span></li>
                  <li className="flex justify-between border-b border-gray-50 py-1"><span>Câmera:</span> <span className="font-bold">{product.specs.camera}</span></li>
                  <li className="flex justify-between py-1"><span>Bateria:</span> <span className="font-bold">{product.specs.battery}</span></li>
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}

        <WhatsAppButton 
          text="COMPRAR AGORA" 
          message={`Olá, quero comprar o ${product.name} da Mega Oferta.`}
          className="w-full"
        />
      </div>
    </motion.div>
  );
};

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 15 });

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 justify-center">
      {[
        { label: 'HORAS', value: timeLeft.hours },
        { label: 'MINUTOS', value: timeLeft.minutes },
        { label: 'SEGUNDOS', value: timeLeft.seconds }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="bg-white text-red-600 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-2xl md:text-3xl font-black shadow-xl">
            {item.value.toString().padStart(2, '0')}
          </div>
          <span className="text-[10px] md:text-xs font-black mt-2 tracking-widest opacity-80">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-gray-900 font-sans selection:bg-red-100 selection:text-red-600">
      
      {/* --- Top Banner --- */}
      <div className="bg-red-600 text-white py-2 px-4 text-center text-xs font-bold uppercase tracking-widest">
        🔥 O MELHOR PREÇO DO BRASIL - MEGA OFERTA TELECEL CLARO 🔥
      </div>

      {/* --- Header / Hero --- */}
      <header className="relative py-12 px-6 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-4 py-1 rounded-full font-bold text-sm">
              <MapPin size={16} />
              Av. Porto Seguro, 611 - Eunápolis
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter text-gray-900 uppercase">
              MEGA OFERTA <br />
              <span className="text-red-600">TELECEL CLARO</span>
            </h1>
            
            <p className="text-xl text-gray-600 font-medium leading-relaxed">
              Loja física no centro da cidade com mais de 10 anos de mercado. 
              Entrega segura com frete fixo para o Nordeste por apenas <span className="text-gray-900 font-bold">R$ 19,90</span>.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {[
                { icon: <CheckCircle2 size={18} />, text: "Nota Fiscal" },
                { icon: <Store size={18} />, text: "Loja Física" },
                { icon: <ShieldCheck size={18} />, text: "Garantia" },
                { icon: <Award size={18} />, text: "Lacrado" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-bold text-gray-700">
                  <span className="text-red-600">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-red-50 -skew-x-12 translate-x-1/4 -z-0 hidden md:block" />
      </header>

      {/* --- March Mega Sale Event Section --- */}
      <section className="relative py-12 md:py-20 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-red-600 -skew-y-2 md:-skew-y-3 origin-left scale-110" />
        
        <div className="max-w-7xl mx-auto relative z-10 text-white">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="space-y-6 md:space-y-10 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="inline-block bg-white text-red-600 px-4 md:px-6 py-1.5 md:py-2 rounded-full font-black text-[10px] md:text-sm uppercase tracking-[0.2em] shadow-2xl"
              >
                ⚡ EVENTO EXCLUSIVO DE MARÇO
              </motion.div>
              
              <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black leading-[0.85] tracking-tighter uppercase">
                MEGA <br />
                <span className="text-gray-900">OFERTAS</span> <br />
                DE MARÇO
              </h2>
              
              <p className="text-lg md:text-2xl font-medium opacity-90 max-w-xl mx-auto lg:mx-0 leading-tight">
                Os preços mais baixos do ano em aparelhos selecionados. 
                <span className="block font-black mt-4 underline decoration-gray-900 underline-offset-8 italic text-gray-900">
                  TEMOS MAIS DE 50 MODELOS EM ESTOQUE NA LOJA!
                </span>
              </p>

              <div className="flex flex-wrap gap-3 md:gap-6 justify-center lg:justify-start">
                <div className="bg-red-700/50 backdrop-blur-md p-3 md:p-5 rounded-2xl border border-white/20 flex items-center gap-3 md:gap-4">
                  <TrendingDown className="text-white shrink-0" size={28} />
                  <div className="text-left">
                    <p className="text-[10px] font-bold opacity-70 uppercase">Descontos de até</p>
                    <p className="text-xl md:text-3xl font-black">R$ 600,00</p>
                  </div>
                </div>
                <div className="bg-red-700/50 backdrop-blur-md p-3 md:p-5 rounded-2xl border border-white/20 flex items-center gap-3 md:gap-4">
                  <AlertTriangle className="text-amber-400 shrink-0" size={28} />
                  <div className="text-left">
                    <p className="text-[10px] font-bold opacity-70 uppercase">Estoque</p>
                    <p className="text-xl md:text-3xl font-black uppercase">Limitado</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-12 border border-white/20 shadow-2xl space-y-6 md:space-y-10 text-center">
              <div className="space-y-3">
                <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] opacity-80">A oferta encerra em:</p>
                <CountdownTimer />
              </div>
              
              <div className="h-px bg-white/20" />
              
              <div className="space-y-4 md:space-y-6">
                <p className="text-base md:text-xl font-bold italic leading-relaxed">
                  "Essas são as ofertas que negociamos direto com a Motorola e Xiaomi para este mês. Não conseguiremos manter esses valores em Abril."
                </p>
                <p className="font-black text-xs md:text-sm uppercase tracking-widest opacity-80">— Equipe Telecel Claro</p>
              </div>

              <WhatsAppButton 
                text="VER TODOS OS MODELOS" 
                message="Olá, vi as Mega Ofertas de Março e quero saber quais outros modelos vocês têm em estoque!"
                className="w-full bg-white !text-red-600 hover:bg-gray-100 text-lg md:text-2xl py-5 md:py-8 shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- Main Offers Section --- */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-gray-200" />
            <h2 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-2">
              <Smartphone className="text-red-600" />
              Escolha seu Modelo
            </h2>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* --- Store Info --- */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <div className="aspect-[9/16] md:aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative">
              <iframe 
                src="https://www.youtube.com/embed/coBexAAtmZY?controls=1&rel=0" 
                title="Telecel Claro Eunápolis - Loja Física"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-center font-bold text-gray-700 uppercase tracking-tight text-sm">
              (temos loja física também)
            </p>
          </motion.div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-gray-900 uppercase leading-none tracking-tighter">
                CONHEÇA <br />
                <span className="text-red-600">NOSSA LOJA</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Telecel Claro – Centro de Eunápolis. Mais de 10 anos atendendo com credibilidade, 
                atendimento humano e compra 100% segura.
              </p>
              
              <a 
                href="https://www.instagram.com/claro.eunapolis.telecel" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition-transform"
              >
                <Instagram size={20} />
                @claro.eunapolis.telecel
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <MapPin />, title: "Localização", desc: "Av. Porto Seguro, 611 - Centro" },
                { icon: <Clock />, title: "Funcionamento", desc: "Seg-Sex: 9h-18h | Sáb: 8h30-13h" },
                { icon: <Zap />, title: "Loja Online", desc: "Atendimento 24 Horas" },
                { icon: <Truck />, title: "Frete Nordeste", desc: "Fixo R$ 19,90" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-red-600">{item.icon}</div>
                  <div>
                    <p className="font-bold text-gray-900">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Trust / Why Us --- */}
      <section className="py-20 px-6 bg-red-600 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
              POR QUE COMPRAR NA <br />
              TELECEL CLARO?
            </h2>
            <div className="h-1 w-24 bg-white mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {[
              "Loja física no centro",
              "Entrega garantida",
              "Nota fiscal",
              "Atendimento humano",
              "WhatsApp direto",
              "Frete Nordeste R$19,90"
            ].map((text, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <CheckCircle2 size={32} className="text-red-200" />
                <p className="font-bold text-lg leading-tight">{text}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
      </section>

      {/* --- Manager Connection Section --- */}
      <section className="py-12 md:py-24 px-4 md:px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-900 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row items-stretch">
            <div className="w-full lg:w-5/12 bg-gray-800 flex items-center justify-center p-6 md:p-10">
              <div className="relative w-full aspect-square md:aspect-auto md:h-full min-h-[400px] md:min-h-[600px] lg:min-h-[750px]">
                <img 
                  src="https://i.ibb.co/tpTWnWct/Whats-App-Image-2026-03-01-at-17-07-32-2.jpg" 
                  alt="Gabriel - Gerente Telecel Claro" 
                  className="absolute inset-0 w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <div className="w-full lg:w-7/12 p-8 md:p-16 lg:p-24 space-y-8 md:space-y-12 text-white flex flex-col justify-center bg-gradient-to-br from-gray-900 to-gray-800">
              <div className="space-y-6 md:space-y-8">
                <div className="inline-flex items-center gap-2 bg-red-600 px-5 py-2 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest shadow-lg shadow-red-900/20">
                  <UserCheck size={18} />
                  Atendimento VIP com o Gerente
                </div>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.9] tracking-tighter">
                  FALE DIRETO COM <br />
                  <span className="text-red-500">GABRIEL</span>
                </h2>
                <div className="h-2 w-24 bg-red-600 rounded-full" />
                <p className="text-xl md:text-3xl text-gray-200 leading-relaxed font-medium italic border-l-4 border-red-600 pl-6 md:pl-8 py-2">
                  "Aqui na Telecel, eu faço questão de atender cada cliente com a atenção que ele merece. Garanto a você a melhor negociação de Eunápolis e um produto com procedência total. Vamos conversar?"
                </p>
                <div className="space-y-2">
                  <p className="font-black text-3xl md:text-4xl text-white">Gabriel</p>
                  <p className="text-red-500 font-bold uppercase tracking-widest text-xs md:text-sm">Gerente Geral - Telecel Claro</p>
                </div>
              </div>

              <div className="space-y-6 md:space-y-8 pt-4">
                <WhatsAppButton 
                  text="CHAMAR O GABRIEL NO WHATSAPP" 
                  message="Olá Gabriel, vi sua foto no site e gostaria de uma oferta especial para um celular. Pode me ajudar?"
                  className="w-full md:w-auto text-lg md:text-2xl px-10 md:px-14 py-6 md:py-10 shadow-2xl shadow-green-900/20"
                />
                <div className="flex flex-wrap gap-4 md:gap-8">
                  <div className="flex items-center gap-2 text-gray-300 font-bold text-sm md:text-lg">
                    <CheckCircle2 size={24} className="text-green-500" />
                    Consultoria Técnica
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 font-bold text-sm md:text-lg">
                    <CheckCircle2 size={24} className="text-green-500" />
                    Preço de Gerente
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Urgency & Final CTA --- */}
      <section className="py-24 px-6 text-center bg-white">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-4">
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-block bg-amber-100 text-amber-700 px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest"
            >
              🚨 ÚLTIMAS UNIDADES DISPONÍVEIS
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter leading-none">
              GARANTA AGORA <br />
              PELO MENOR VALOR
            </h2>
            <p className="text-xl text-gray-500 max-w-xl mx-auto">
              Você pode esperar e pagar mais caro depois ou garantir agora a sua Mega Oferta.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <WhatsAppButton 
              text="GARANTIR OFERTA AGORA" 
              message="Olá, quero comprar o modelo destaque da Mega Oferta."
              className="text-xl px-12 py-6"
            />
          </div>

          <div className="pt-8 border-t border-gray-100">
            <p className="text-gray-400 font-bold uppercase text-sm tracking-widest mb-4">Precisa de ajuda?</p>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá, quero falar com um atendente agora.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-red-600 font-black hover:underline text-lg"
            >
              FALAR COM ATENDENTE HUMANO AGORA MESMO
              <ChevronDown size={20} className="-rotate-90" />
            </a>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-gray-900 text-gray-500 py-12 px-6 text-center text-sm border-t border-gray-800">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex justify-center gap-4">
            <a 
              href="https://www.instagram.com/claro.eunapolis.telecel" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 font-bold"
            >
              <Instagram size={20} />
              claro.eunapolis.telecel
            </a>
          </div>
          <div className="space-y-2">
            <p className="font-bold text-white uppercase tracking-widest">Telecel Claro Eunápolis</p>
            <p>Avenida Porto Seguro, 611 - Centro, Eunápolis - BA</p>
            <p className="text-xs">Seg a Sex: 09:00 às 18:00 | Sáb: 08:30 às 13:00 | Online 24h</p>
            <p>© {new Date().getFullYear()} Todos os direitos reservados. Imagens meramente ilustrativas.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <a 
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl animate-bounce"
        >
          <MessageCircle size={32} />
        </a>
      </div>
    </div>
  );
}
