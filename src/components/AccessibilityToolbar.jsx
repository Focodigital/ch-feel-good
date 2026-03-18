import React, { useState, useEffect } from 'react';
import { Eye, ZoomIn, ZoomOut, Image, X, Accessibility } from 'lucide-react';

export default function AccessibilityToolbar() {
  const [open, setOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [imageReading, setImageReading] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  useEffect(() => {
    if (!imageReading) return;

    const handleMouseOver = (e) => {
      const img = e.target.closest('img');
      if (!img) return;
      const alt = img.getAttribute('alt');
      if (alt && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(alt);
        utterance.lang = 'pt-BR';
        window.speechSynthesis.speak(utterance);
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    return () => document.removeEventListener('mouseover', handleMouseOver);
  }, [imageReading]);

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 10, 150));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 10, 80));
  const resetFontSize = () => setFontSize(100);

  return (
    <>
      <style>{`
        body.high-contrast {
          filter: contrast(1.8) brightness(0.9);
        }
        body.high-contrast img {
          filter: contrast(1.5);
        }
      `}</style>

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Abrir ferramentas de acessibilidade"
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-[9999] bg-[#1B5E3B] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#0F3A24] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Accessibility className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Ferramentas de acessibilidade"
          className="fixed bottom-24 right-6 z-[9999] bg-white rounded-2xl shadow-2xl border border-gray-200 p-5 w-64"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1B5E3B] text-sm">Acessibilidade</h2>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar ferramentas de acessibilidade"
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Contrast */}
          <div className="mb-4">
            <p className="text-xs text-gray-500 mb-2">Alto Contraste</p>
            <button
              onClick={() => setHighContrast(!highContrast)}
              aria-pressed={highContrast}
              aria-label={highContrast ? 'Desativar alto contraste' : 'Ativar alto contraste'}
              className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                highContrast
                  ? 'bg-[#1B5E3B] text-white border-[#1B5E3B]'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              {highContrast ? 'Contraste ativado' : 'Ativar contraste'}
            </button>
          </div>

          {/* Font size */}
          <div className="mb-4">
            <p className="text-xs text-gray-500 mb-2">Tamanho da fonte ({fontSize}%)</p>
            <div className="flex items-center gap-2">
              <button
                onClick={decreaseFontSize}
                aria-label="Diminuir tamanho da fonte"
                className="flex-1 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center transition-colors"
              >
                <ZoomOut className="w-4 h-4 text-gray-600" aria-hidden="true" />
              </button>
              <button
                onClick={resetFontSize}
                aria-label="Restaurar tamanho da fonte"
                className="text-xs text-[#1B5E3B] font-medium hover:underline px-1"
              >
                Reset
              </button>
              <button
                onClick={increaseFontSize}
                aria-label="Aumentar tamanho da fonte"
                className="flex-1 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center transition-colors"
              >
                <ZoomIn className="w-4 h-4 text-gray-600" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Image reading */}
          <div>
            <p className="text-xs text-gray-500 mb-2">Leitura de Imagens</p>
            <button
              onClick={() => setImageReading(!imageReading)}
              aria-pressed={imageReading}
              aria-label={imageReading ? 'Desativar leitura de imagens' : 'Ativar leitura de imagens ao passar o mouse'}
              className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                imageReading
                  ? 'bg-[#1B5E3B] text-white border-[#1B5E3B]'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Image className="w-4 h-4" aria-hidden="true" />
              {imageReading ? 'Leitura ativada' : 'Ativar leitura'}
            </button>
            {imageReading && (
              <p className="text-xs text-gray-400 mt-1 text-center">Passe o mouse sobre uma imagem</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}